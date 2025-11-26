// ======================================================================
// AOS INIT
// ======================================================================
AOS.init({
  duration: 1000,
  once: true,
  easing: "ease-in-out",
});

// ======================================================================
// PAGE READY
// ======================================================================
document.addEventListener("DOMContentLoaded", () => {
  // ======================================================================
  // PARTICLES
  // ======================================================================
  particlesJS("particles-js", {
    particles: {
      number: { value: 120, density: { enable: true, value_area: 1200 } },
      color: { value: "#00d4ff" },
      shape: { type: "circle" },
      opacity: { value: 0.45 },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 140,
        color: "#ff00ff",
        opacity: 0.5,
        width: 1,
      },
      move: { enable: true, speed: 2.2 },
    },
    interactivity: {
      detect_on: "canvas",
      events: { onhover: { enable: true, mode: "repulse" } },
    },
    retina_detect: true,
  });

  // ======================================================================
  // HAMBURGER MENU
  // ======================================================================
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  // Close after click
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  // ======================================================================
  // SMOOTH SCROLL
  // ======================================================================
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ======================================================================
  // ACTIVE NAV LINK
  // ======================================================================
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let pos = window.scrollY + 200;
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        navItems.forEach((a) => a.classList.remove("active"));
        document
          .querySelector(`.nav-links a[href="#${sec.id}"]`)
          ?.classList.add("active");
      }
    });
  });

  // ======================================================================
  // HEADER SCROLL BLUR
  // ======================================================================
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  });

  // ======================================================================
  // GSAP SLIDER (CLEAN, RESPONSIVE)
  // ======================================================================
  const track = document.querySelector(".slide-track");
  if (track) {
    let images = Array.from(track.children);
    let current = 0;

    function moveSlider() {
      let w = images[0].clientWidth + 32; // auto spacing
      gsap.to(track, {
        x: -current * w,
        duration: 1.1,
        ease: "power3.inOut",
      });
      current = (current + 1) % images.length;
    }

    setInterval(moveSlider, 3000);
  }
});

// ======================================================================
// LOADER HIDE
// ======================================================================
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hidden");
  }, 400);
});
