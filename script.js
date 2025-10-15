// Hamburger izvēlne
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Modālais logs
const modal = document.getElementById("modal");
const openBtns = document.querySelectorAll(".open-modal");
const closeBtn = document.querySelector(".close");
const modalTitle = document.getElementById("modal-title");
const modalInfo = document.getElementById("modal-info");

openBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.getAttribute("data-title");
    modalInfo.textContent = btn.getAttribute("data-info");
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Light/Dark režīma pārslēgšana
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "🌙";
  } else {
    toggleBtn.textContent = "☀️";
  }
});
