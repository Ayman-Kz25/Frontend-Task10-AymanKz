const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80; // adjust for navbar height
    const sectionHeight = section.clientHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const icon = themeToggle.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-theme");
  icon.classList.replace("ri-sun-fill", "ri-moon-fill");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");

  if (body.classList.contains("dark-theme")) {
    icon.classList.replace("ri-sun-fill", "ri-moon-fill");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("ri-moon-fill", "ri-sun-fill");
    localStorage.setItem("theme", "light");
  }
});

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar ul");
const hamburgerIcon = document.querySelector(".hamburger i");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");

  // toggle icon
  if (navMenu.classList.contains("show")) {
    hamburgerIcon.classList.replace("ri-menu-line", "ri-close-line");
  } else {
    hamburgerIcon.classList.replace("ri-close-line", "ri-menu-line");
  }
});

// Close menu on nav link click
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    hamburgerIcon.classList.replace("ri-close-line", "ri-menu-line");
  });
});
