document.addEventListener("DOMContentLoaded", () => {

  const modal = document.getElementById("modal");
  const openModalBtns = document.querySelectorAll(".openModal");
  const closeModalBtn = document.getElementById("closeModal");
  const form = document.getElementById("registrationForm");

  // Safety check
  if (!modal || !closeModalBtn || !form) {
    console.error("Modal or form not found");
    return;
  }

  // ===== Open Modal =====
  openModalBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modal.classList.remove("hidden");
    });
  });

  // ===== Close Modal =====
  closeModalBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", e => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // ===== Alert Function =====
  function showAlert(message) {
    const alertBox = document.getElementById("alertBox");
    if (!alertBox) return;

    alertBox.innerText = message;
    alertBox.classList.remove("hidden");

    setTimeout(() => alertBox.classList.add("hidden"), 3000);
  }

  // ===== Form Submit =====
  form.addEventListener("submit", e => {
    e.preventDefault();

    const fullnameEl = document.getElementById("fullname");
    const emailEl = document.getElementById("email");
    const mobileEl = document.getElementById("mobile");
    const institutionEl = document.getElementById("institution");
    const countryEl = document.getElementById("country");
    const categoryEl = document.getElementById("category");
    const presentationModeEl = document.getElementById("presentation");
    const fileUploadEl = document.getElementById("fileUpload");

    if (
      !fullnameEl || !emailEl || !mobileEl ||
      !institutionEl || !countryEl || !categoryEl ||
      !presentationModeEl || !fileUploadEl
    ) {
      console.error("Form element missing. Check IDs.");
      return;
    }

    const fullname = fullnameEl.value.trim();
    const email = emailEl.value.trim();
    
    const mobile = mobileEl.value.trim();
    const institution = institutionEl.value.trim();
    const country = countryEl.value.trim();
    const category = categoryEl.value;
    const presentation = presentationModeEl.value;
    const fileUpload = fileUploadEl.files.length;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;

    if (!fullname) return showAlert("❌ Enter full name");
    if (!emailPattern.test(email)) return showAlert("❌ Invalid email");
    if (!mobilePattern.test(mobile)) return showAlert("❌ Enter 10-digit mobile");
    if (!institution) return showAlert("❌ Enter institution");
    if (!country) return showAlert("❌ Enter country");
    if (!category) return showAlert("❌ Select category");
    if (!presentation) return showAlert("❌ Select presentation mode");
    if (!fileUpload) return showAlert("❌ Upload file");

    // ✅ Show success alert
  showAlert("✅ Registration Successful!");

  // ✅ Wait 1.5s and then submit normally + redirect
  setTimeout(() => {
    form.submit();          // send data to PHP
    window.location.href = "index.html"; // redirect after submit
  }, 1500);
});
});
  