/* =========================================================
   Portfolio interactivity — Vanilla JS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Current year in footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu when a link is clicked (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Navbar border on scroll + back-to-top ---------- */
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
    backToTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* ---------- Render skills ---------- */
  const skills = [
    { name: "JavaScript", icon: "🟨", level: 95 },
    { name: "TypeScript", icon: "🔷", level: 90 },
    { name: "React",      icon: "⚛️", level: 92 },
    { name: "Node.js",    icon: "🟢", level: 88 },
    { name: "Python",     icon: "🐍", level: 85 },
    { name: "SQL",        icon: "🗄️", level: 80 },
    { name: "Git",        icon: "🔧", level: 90 },
    { name: "Next.js",    icon: "▲",  level: 87 },
  ];

  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = skills
    .map(
      (s) => `
      <div class="skill-card" data-level="${s.level}">
        <div class="skill-icon">${s.icon}</div>
        <div class="skill-name">${s.name}</div>
        <div class="skill-bar"><span></span></div>
      </div>`
    )
    .join("");

  /* ---------- Animate skill bars when skills section is visible ---------- */
  const fillSkillBars = () => {
    document.querySelectorAll(".skill-card").forEach((card) => {
      const level = card.getAttribute("data-level");
      card.querySelector(".skill-bar span").style.width = level + "%";
    });
  };

  /* ---------- Reveal sections on scroll (IntersectionObserver) ---------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          if (entry.target.id === "skills") fillSkillBars();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".section").forEach((sec) => observer.observe(sec));

  /* ---------- Contact form (front-end validation + feedback) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Simple validation
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !email || !message) {
      status.style.color = "#f87171";
      status.textContent = "Please fill in all fields.";
      return;
    }
    if (!emailValid) {
      status.style.color = "#f87171";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    // Success (no backend — replace with your own endpoint/service)
    status.style.color = "var(--accent-2)";
    status.textContent = `Thanks, ${name}! Your message has been sent. ✓`;
    form.reset();
  });
});
