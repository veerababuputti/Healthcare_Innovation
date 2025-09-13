// Load existing logs from localStorage
let logs = JSON.parse(localStorage.getItem("logs")) || [];

// DOM elements
const form = document.getElementById("symptomForm");
const logsList = document.getElementById("logsList");
const ctx = document.getElementById("trendChart").getContext("2d");
const downloadPDFBtn = document.getElementById("downloadPDF");

// Render logs in history
function renderLogs() {
  logsList.innerHTML = "";
  logs.forEach((log) => {
    const li = document.createElement("li");
    li.textContent = `${log.date} - ${log.symptom} [${log.severity}] → ${log.triage}`;
    logsList.appendChild(li);
  });
}

// Basic triage logic
function triage(symptom, severity) {
  if (severity === "severe" || symptom.toLowerCase().includes("fever")) {
    return "Visit doctor";
  }
  if (severity === "moderate") {
    return "Monitor closely";
  }
  return "Self-monitor";
}

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const symptom = document.getElementById("symptom").value;
  const severity = document.getElementById("severity").value;

  const newLog = {
    date: new Date().toLocaleDateString(),
    symptom,
    severity,
    triage: triage(symptom, severity),
  };

  logs.push(newLog);
  localStorage.setItem("logs", JSON.stringify(logs));

  renderLogs();
  updateChart();
  form.reset();
});

// Severity helpers
function severityToNumber(severity) {
  if (severity === "mild") return 1;
  if (severity === "moderate") return 2;
  if (severity === "severe") return 3;
  return 0;
}
function severityLabel(num) {
  if (num === 1) return "Mild";
  if (num === 2) return "Moderate";
  if (num === 3) return "Severe";
  return "";
}

// Keep only latest entry per symptom
function getLatestSymptoms(logs) {
  const map = {};
  logs.forEach(log => {
    map[log.symptom] = log;
  });
  return Object.values(map);
}

// Chart.js setup
let chart = new Chart(ctx, {
  type: "bar",
  data: { labels: [], datasets: [{ label: "Symptom Severity", data: [], backgroundColor: [] }] },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${severityLabel(context.raw)}`;
          }
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 3,
        ticks: {
          stepSize: 1,
          callback: function(value) { return severityLabel(value); }
        },
        title: { display: true, text: "Severity" }
      },
      x: { title: { display: true, text: "Symptoms" } }
    }
  }
});

// Update chart with unique latest logs
function updateChart() {
  const latestLogs = getLatestSymptoms(logs);

  chart.data.labels = latestLogs.map(l => l.symptom);
  chart.data.datasets[0].data = latestLogs.map(l => severityToNumber(l.severity));
  chart.data.datasets[0].backgroundColor = latestLogs.map(l =>
    l.severity === "mild" ? "#90be6d" : 
    l.severity === "moderate" ? "#f9c74f" : 
    "#f94144"
  );
  chart.update();
}

// Download PDF Report
async function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Smart Symptom Tracker - Health Report", 10, 10);

  doc.setFontSize(12);
  logs.forEach((log, i) => {
    doc.text(
      `${i + 1}. ${log.date} - ${log.symptom} [${log.severity}] → ${log.triage}`,
      10,
      20 + i * 10
    );
  });

  // Add chart
  const chartImage = chart.toBase64Image();
  doc.addPage();
  doc.text("Health Trends Chart", 10, 10);
  doc.addImage(chartImage, "PNG", 10, 20, 180, 100);

  doc.save("health_report.pdf");
}

downloadPDFBtn.addEventListener("click", downloadPDF);

// Initial render
renderLogs();
updateChart();
