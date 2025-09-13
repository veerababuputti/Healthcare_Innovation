const form = document.getElementById("recommendationForm");
const resultDiv = document.getElementById("recommendationResult");
const consultDoctorContainer = document.getElementById("consultDoctorContainer");

// Simple disease-to-medicine mapping
const medicineMap = {
  flu: ["Paracetamol", "Rest", "Plenty of fluids"],
  diabetes: ["Insulin", "Metformin", "Diet control"],
  headache: ["Paracetamol", "Rest"],
  fever: ["Paracetamol", "Ibuprofen", "Hydration"],
  cough: ["Cough syrup", "Warm fluids"],
  cold: ["Antihistamines", "Steam inhalation"],
  asthma: ["Inhaler", "Avoid triggers"],
  sorethroat: ["Saltwater gargle", "Throat lozenges"],
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const disease = document.getElementById("disease").value.trim().toLowerCase();
  const severity = document.getElementById("severity").value;
  consultDoctorContainer.innerHTML = "";
  resultDiv.innerHTML = "";

  if (severity === "mild") {
    if (medicineMap[disease]) {
      let listHTML = `<h4>💊 Recommendation for ${disease}:</h4><ul>`;
      medicineMap[disease].forEach((med) => {
        listHTML += `<li>${med}</li>`;
      });
      listHTML += "</ul>";
      resultDiv.innerHTML = listHTML;
    } else {
      resultDiv.textContent = `No specific medicine found for ${disease}. Please consult a doctor if symptoms persist.`;
    }
  } else if (severity === "medium" || severity === "heavy") {
    resultDiv.textContent = `For ${disease} with ${severity} severity, it is recommended to consult a doctor.`;
    consultDoctorContainer.innerHTML =
      '<button id="consultDoctorBtn" style="margin-top:1rem;padding:0.7rem 1.2rem;background:#0077b6;color:white;border:none;border-radius:5px;cursor:pointer;">Consult the Doctor</button>';
    document.getElementById("consultDoctorBtn").addEventListener("click", () => {
      window.location.href = "consultation.html";
    });
  } else {
    resultDiv.textContent = "Please select severity.";
  }
  form.reset();
});
