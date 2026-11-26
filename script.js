const navLinks = document.querySelectorAll(".nav a");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

// Mobile menu
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
navLinks.forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Highlight the section currently in view
const sections = document.querySelectorAll(".section");
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
    );
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(s => spy.observe(s));

// Fade sections in as they scroll into view
sections[0].classList.add("visible");
const reveal = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add("visible"));
}, { threshold: 0.1 });
sections.forEach(s => reveal.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();
