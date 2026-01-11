document.addEventListener("DOMContentLoaded", () => {

  // ===== Modal Elements FIRST =====
  const modal = document.getElementById("modal");
  const openModalBtns = document.querySelectorAll(".openModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalAlert = document.getElementById("modalAlert");
  const form = document.getElementById("registrationForm");
  const spinner = document.getElementById("spinnerOverlay");

  // ===== Alert Function =====
  function showModalAlert(message, type = "error") {
    modalAlert.innerText = message;
    modalAlert.classList.remove("hidden");

    if (type === "error") {
      modalAlert.classList.remove("bg-green-500");
      modalAlert.classList.add("bg-red-500");
    } else {
      modalAlert.classList.remove("bg-red-500");
      modalAlert.classList.add("bg-green-500");
    }

    setTimeout(() => modalAlert.classList.add("hidden"), 3000);
  }

  // ===== Modal Controls =====
  openModalBtns.forEach(btn =>
    btn.addEventListener("click", () => modal.classList.remove("hidden"))
  );

  closeModalBtn.addEventListener("click", () =>
    modal.classList.add("hidden")
  );

  window.addEventListener("click", e => {
    if (e.target === modal) modal.classList.add("hidden");
  });


  // Mobile menu elements
//Mobile Menu Toggle
  //Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const journalBtn = document.getElementById("journalBtn");
const journalDropdown = document.getElementById("journalDropdown");
const journalArrow = document.getElementById("journalArrow");

// Toggle mobile menu
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Close menu when any normal link is clicked
document.querySelectorAll("#mobileMenu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    journalDropdown.classList.add("hidden"); // close dropdown too
    journalArrow.classList.remove("rotate-180");
  });
});

// Toggle Journal dropdown
journalBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent menu closing
  journalDropdown.classList.toggle("hidden");
  journalArrow.classList.toggle("rotate-180");
});

// Optional: Close dropdown if clicking outside
document.addEventListener("click", (e) => {
  if (!journalBtn.contains(e.target)) {
    journalDropdown.classList.add("hidden");
    journalArrow.classList.remove("rotate-180");
  }
});

// ✅ Close mobile menu and dropdown on scroll
window.addEventListener("scroll", () => {
  if (!mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("hidden");
    journalDropdown.classList.add("hidden");
    journalArrow.classList.remove("rotate-180");
  }
});





  // ===== Form Submission =====
  form.addEventListener("submit", e => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[0-9]{10}$/;

    if (!form.fullname.value.trim()) return showModalAlert("❌ Enter full name");
    if (!emailPattern.test(form.email.value)) return showModalAlert("❌ Invalid email");
    if (!mobilePattern.test(form.mobile.value)) return showModalAlert("❌ Invalid mobile");
    if (!form.fileUpload.files.length) return showModalAlert("❌ Upload a file");

    // ✅ SHOW spinner
    spinner.style.display = "flex";

    fetch(form.action, {
  method: form.method,
  body: new FormData(form)
})
.then(res => res.json())
.then(data => {
  spinner.style.display = "none";
  console.log("SERVER RESPONSE:", data);

  if (data.status === "success") {
    showModalAlert("✅ Registration Successful!", "success");
    form.reset();

    // ⏳ Redirect after 2 seconds
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    showModalAlert("❌ " + (data.error || "Registration failed"));
  }
})
.catch(err => {
  spinner.style.display = "none";
  showModalAlert("❌ Submission error");
  console.error(err);
});
  });
  

  // ===== Scroll Up Button =====
  const scrollUpBtn = document.getElementById("scrollUpBtn");
  window.addEventListener("scroll", () => {
    scrollUpBtn.classList.toggle("hidden", window.scrollY < 300);
  });

  scrollUpBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

});


//Timer
// Set the target date for the countdown
const countdownDate = new Date("2026-04-17T09:00:00").getTime(); // Replace with your date

function updateCountdown() {
  const now = new Date().getTime();
  const distance = countdownDate - now;

  if (distance < 0) {
    // Countdown finished
    document.getElementById("days").innerText = 0;
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
  document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
  document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");
}

// Update countdown every second
const countdownInterval = setInterval(updateCountdown, 1000);

// Initialize immediately
updateCountdown();





  


