document.getElementById("consultationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent default form submission

  // Gather form data
  const formData = {
    firstName: document.getElementById("firstName").value,
    contactNumber: document.getElementById("contactNumber").value,
    village: document.getElementById("village").value,
    email: document.getElementById("email").value,
    issue: document.getElementById("issue").value,
  };

  // Store the data in localStorage
  localStorage.setItem("consultationData", JSON.stringify(formData));

  // Show popup with user details first, then consultation message
  let detailsMsg =
    `Your submitted details:\n` +
    `Name: ${formData.firstName}\n` +
    `Contact Number: ${formData.contactNumber}\n` +
    `Village: ${formData.village}\n` +
    `Email: ${formData.email}\n` +
    `Issue: ${formData.issue}\n\n`;

  detailsMsg +=
    "We have observed your Request\n" +
    "Our team will consult you within 15min,\n\n" +
    "Your health is our Priority\n" +
    "Have a speed recovery";

  alert(detailsMsg);
  document.getElementById("consultationForm").reset();
});