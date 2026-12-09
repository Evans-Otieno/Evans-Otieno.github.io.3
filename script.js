/* EVANCE OTIENO PORTFOLIO — VANILLA JAVASCRIPT
   Features: mobile menu, theme switch, project filtering,
   contact form validation, current year and back-to-top button. */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const backToTop = document.getElementById("backToTop");

// Mobile navigation: toggle visibility and update accessible state.
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after choosing a section.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Restore the selected theme from local browser storage.
const savedTheme = localStorage.getItem("evancePortfolioTheme");
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
  themeToggle.setAttribute("aria-label", "Switch to dark theme");
}

// Switch between dark and light colour themes.
themeToggle.addEventListener("click", () => {
  const light = document.body.classList.toggle("light-theme");
  themeToggle.textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  localStorage.setItem("evancePortfolioTheme", light ? "light" : "dark");
});

// Project gallery filter: show only cards matching the selected category.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

// Add the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form validation. A valid form prepares an email in the visitor's
// email application; it does not transmit data to a server.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const subject = document.getElementById("visitorSubject").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();
  const feedback = document.getElementById("formFeedback");

  const errors = {
    name: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    subject: document.getElementById("subjectError"),
    message: document.getElementById("messageError")
  };
  Object.values(errors).forEach((field) => field.textContent = "");
  feedback.textContent = "";

  let valid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    errors.name.textContent = "Enter your name (at least 2 characters).";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    errors.email.textContent = "Enter a valid email address.";
    valid = false;
  }
  if (subject.length < 3) {
    errors.subject.textContent = "Enter a subject (at least 3 characters).";
    valid = false;
  }
  if (message.length < 10) {
    errors.message.textContent = "Enter a message of at least 10 characters.";
    valid = false;
  }
  if (!valid) {
    feedback.textContent = "Please correct the highlighted fields.";
    return;
  }

  // Portfolio contact destination.
  const portfolioEmail = "e6807200@gmail.com";

  const mailSubject = encodeURIComponent("Portfolio enquiry: " + subject);
  const mailBody = encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
  );
  feedback.textContent = "Your email application should open with the message prepared. Review it and press Send there.";
  window.location.href = `mailto:${portfolioEmail}?subject=${mailSubject}&body=${mailBody}`;
});

// Show the back-to-top control after the visitor scrolls down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
