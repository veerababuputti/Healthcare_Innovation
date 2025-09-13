const form = document.getElementById("reminderForm");
const reminderStatus = document.getElementById("reminderStatus");
const reminderList = document.getElementById("reminderList");

// Ask for Notification Permission
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}

// Handle reminder form submit

function getReminders() {
  return JSON.parse(localStorage.getItem("reminders") || "[]");
}

function saveReminders(reminders) {
  localStorage.setItem("reminders", JSON.stringify(reminders));
}

function renderReminders() {
  const reminders = getReminders();
  reminderList.innerHTML = "";
  reminders.forEach((rem, idx) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>Task:</strong> ${rem.task}<br>
      <strong>Date:</strong> ${rem.date}<br>
      <strong>Time:</strong> ${rem.time}<br>
      <strong>Mobile:</strong> ${rem.mobile}<br>
      <button onclick="updateReminder(${idx})">Update</button>
      <button onclick="deleteReminder(${idx})" style="background:#d9534f;color:white;">Delete</button>
    `;
    reminderList.appendChild(li);
  });
}

window.updateReminder = function(idx) {
  const reminders = getReminders();
  const rem = reminders[idx];
  document.getElementById("reminderTask").value = rem.task;
  document.getElementById("reminderDate").value = rem.date;
  // Parse time for update
  const match = rem.time.match(/(\d{2}):(\d{2}) (AM|PM)/);
  if (match) {
    document.getElementById("reminderHour").value = match[1];
    document.getElementById("reminderMinute").value = match[2];
    document.getElementById("reminderAMPM").value = match[3];
  }
  document.getElementById("reminderMobile").value = rem.mobile;
  deleteReminder(idx);
}

window.deleteReminder = function(idx) {
  const reminders = getReminders();
  reminders.splice(idx, 1);
  saveReminders(reminders);
  renderReminders();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = document.getElementById("reminderTask").value;
  const date = document.getElementById("reminderDate").value;
  const hour = document.getElementById("reminderHour").value;
  const minute = document.getElementById("reminderMinute").value;
  const ampm = document.getElementById("reminderAMPM").value;
  const mobile = document.getElementById("reminderMobile").value;

  // Convert to 24-hour format for logic
  let hour24 = parseInt(hour, 10);
  if (ampm === "PM" && hour24 !== 12) hour24 += 12;
  if (ampm === "AM" && hour24 === 12) hour24 = 0;
  const time24 = `${String(hour24).padStart(2, "0")}:${minute}`;
  const timeDisplay = `${hour}:${minute} ${ampm}`;

  const reminders = getReminders();
  reminders.push({ task, date, time: timeDisplay, time24, mobile });
  saveReminders(reminders);
  renderReminders();

  reminderStatus.textContent = `✅ Reminder set for ${task} on ${date} at ${timeDisplay}`;
  startReminder(task, date, time24, mobile);
  form.reset();
});

// Start reminder check

function startReminder(task, date, time24, mobile) {
  // Only one interval per reminder
  const reminderKey = `${task}-${date}-${time24}-${mobile}`;
  if (window[reminderKey]) return;
  window[reminderKey] = setInterval(() => {
    const now = new Date();
    const currentDate = now.toISOString().slice(0,10);
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (currentDate === date && currentTime === time24) {
      showNotification("⏰ Reminder: " + task, `Scheduled for ${date} at ${time24}`);
      // Simulate SMS notification
      alert(`SMS sent to ${mobile}: Reminder for '${task}' at ${time24}`);
      clearInterval(window[reminderKey]);
    }
  }, 60000);
}

// Show browser notification
function showNotification(title, message) {
  if (Notification.permission === "granted") {
    new Notification(title, { body: message, icon: "https://cdn-icons-png.flaticon.com/512/2966/2966489.png" });
  }
}

// Send Recommendation button popup
const sendRecommendationBtn = document.getElementById("sendRecommendationBtn");
if (sendRecommendationBtn) {
  sendRecommendationBtn.addEventListener("click", () => {
    const reminders = getReminders();
    if (reminders.length === 0) {
      alert("No reminder details found to send recommendation.");
      return;
    }
    // Use the last reminder as the most recent
    const rem = reminders[reminders.length - 1];
    let detailsMsg =
      `Your submitted details:\n` +
      `Task: ${rem.task}\n` +
      `Date: ${rem.date}\n` +
      `Time: ${rem.time}\n` +
      `Mobile: ${rem.mobile}\n\n`;
    detailsMsg +=
      "Based on your reminder, we recommend you to stay consistent with your health tasks.\n" +
      "If you need further medical advice, please consult your doctor.";
    alert(detailsMsg);
  });
}

// Auto-load reminders if saved
const reminders = getReminders();
reminders.forEach(rem => {
  startReminder(rem.task, rem.date, rem.time24, rem.mobile);
});
renderReminders();
