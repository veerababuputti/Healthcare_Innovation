// Load existing profile from localStorage
let profile = JSON.parse(localStorage.getItem("profile")) || {};

// DOM elements
const form = document.getElementById("profileForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const ageField = document.getElementById("age");
const genderField = document.getElementById("gender");
const historyField = document.getElementById("history");
const allergiesField = document.getElementById("allergies");
const profileDetailsSection = document.getElementById("profileDetailsSection");
const profileDetailsDiv = document.getElementById("profileDetails");
const updateBtn = document.getElementById("updateProfileBtn");
const deleteBtn = document.getElementById("deleteProfileBtn");

// Populate form if data exists
function loadProfile() {
  if (profile.name) nameField.value = profile.name;
  if (profile.email) emailField.value = profile.email;
  if (profile.age) ageField.value = profile.age;
  if (profile.gender) genderField.value = profile.gender;
  if (profile.history) historyField.value = profile.history;
  if (profile.allergies) allergiesField.value = profile.allergies;
  displayProfileDetails();
}

// Save profile on form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  profile = {
    name: nameField.value,
    email: emailField.value,
    age: ageField.value,
    gender: genderField.value,
    history: historyField.value,
    allergies: allergiesField.value,
  };

  localStorage.setItem("profile", JSON.stringify(profile));
  alert("Profile saved successfully ✅");
  form.reset();
  displayProfileDetails();
});


function displayProfileDetails() {
  if (profile && profile.name) {
    profileDetailsSection.style.display = "block";
    profileDetailsDiv.innerHTML = `
      <p><strong>Name:</strong> ${profile.name}</p>
      <p><strong>Email:</strong> ${profile.email}</p>
      <p><strong>Age:</strong> ${profile.age}</p>
      <p><strong>Gender:</strong> ${profile.gender}</p>
      <p><strong>Medical History:</strong> ${profile.history}</p>
      ${profile.allergies ? `<p><strong>Allergies:</strong> ${profile.allergies}</p>` : ""}
    `;
    profileDetailsSection.style.display = "block";
  } else {
    profileDetailsSection.style.display = "none";
    profileDetailsDiv.innerHTML = "";
  }
}

updateBtn.addEventListener("click", () => {
  // Show form with current profile data for editing
  form.scrollIntoView({ behavior: "smooth" });
});

deleteBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete your profile?")) {
    localStorage.removeItem("profile");
    profile = {};
    form.reset();
    displayProfileDetails();
    alert("Profile deleted.");
  }
});

// Medicine Recommendation button navigation
const medicineRecomendationBtn = document.getElementById("medicineRecomendationBtn");
if (medicineRecomendationBtn) {
  medicineRecomendationBtn.addEventListener("click", () => {
    window.location.href = "recomendation.html";
  });
}

// Load on page start
loadProfile();
