const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");
const icon = menuIcon.querySelector("i");

function closeMenu() {
  navLinks.classList.remove("active");
  overlay.classList.remove("active");
  icon.classList.remove("fa-xmark");
  icon.classList.add("fa-bars");
}

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  overlay.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    closeMenu();
  }
});

// Close when clicking outside
overlay.addEventListener("click", closeMenu);

// Close when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});
