const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;

function setTheme(isDark) {
  root.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) {
    setTheme(saved === "dark");
  } else {
    setTheme(prefersDark.matches);
  }
}

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".site-nav ul");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    menu.setAttribute("aria-expanded", String(!expanded));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-expanded", "false");
    });
  });
}

function initThemeToggle() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;

  btn.textContent = root.classList.contains("dark") ? "☀️" : "🌙";

  btn.addEventListener("click", () => {
    const isDark = !root.classList.contains("dark");
    setTheme(isDark);
    btn.textContent = isDark ? "☀️" : "🌙";
  });
}

function initContactForm() {
  const form = document.querySelector(".contact-form");
  const status = document.querySelector(".form-status");

  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const message = data.get("message")?.toString().trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in all fields.";
      status.style.color = "tomato";
      return;
    }

    status.textContent = "Thanks! Message sent successfully.";
    status.style.color = "";
    form.reset();
  });
}

function reveal() {
  const elements = document.querySelectorAll(
    ".section, .hero-card .card, .project-card"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((el) => observer.observe(el));
}

function setYear() {
  const el = document.querySelector("#year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initThemeToggle();
  initContactForm();
  reveal();
  setYear();
});

