// ============================================
// MAIN.JS: navigation and scroll reveals
// ============================================

(function () {
  "use strict";

  // Mobile navigation toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const header = document.querySelector("header");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Smooth scrolling for anchor links
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        if (hamburger) hamburger.setAttribute("aria-expanded", "false");
      }
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  });

  // ============================================
  // 1. SCROLL-TRIGGERED SECTION REVEALS
  // ============================================
  function initScrollReveals() {
    const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            // Don't unobserve — allows re-triggering if needed
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // ============================================
  // 5. ANIMATED TIMELINE
  // ============================================
  function initTimeline() {
    const timeline = document.querySelector(".journey-timeline");
    if (!timeline) return;

    const timelineLine = timeline.querySelector(".timeline-progress-line");
    const dots = timeline.querySelectorAll(".timeline-dot");
    const items = timeline.querySelectorAll(".timeline-item");

    const timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Calculate how much of the timeline is visible
            const rect = timeline.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const scrollProgress = Math.min(
              Math.max((windowHeight - rect.top) / (rect.height + windowHeight * 0.5), 0),
              1
            );

            if (timelineLine) {
              timelineLine.style.height = `${scrollProgress * 100}%`;
            }
          }
        });
      },
      { threshold: Array.from({ length: 20 }, (_, i) => i / 20) }
    );

    timelineObserver.observe(timeline);

    // Scroll listener for fine-grained timeline progress
    window.addEventListener(
      "scroll",
      () => {
        const rect = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollProgress = Math.min(
          Math.max((windowHeight - rect.top) / (rect.height + windowHeight * 0.3), 0),
          1
        );

        if (timelineLine) {
          timelineLine.style.height = `${scrollProgress * 100}%`;
        }

        // Activate dots and items based on their position
        dots.forEach((dot, i) => {
          const dotRect = dot.getBoundingClientRect();
          if (dotRect.top < windowHeight * 0.7) {
            dot.classList.add("active");
            if (items[i]) items[i].classList.add("revealed");
          }
        });
      },
      { passive: true }
    );
  }

  // ============================================
  // 6. HEADER SCROLL EFFECT
  // ============================================
  function initHeaderScroll() {
    const connectSection = document.querySelector(".connect-section");
    const lightSections = document.querySelectorAll(".section-light, .gradient-black-to-white, .gradient-white-to-black");

    window.addEventListener(
      "scroll",
      () => {
        const heroSection = document.querySelector(".hero");
        if (!heroSection) return;
        const heroHeight = heroSection.offsetHeight;

        if (window.scrollY > heroHeight * 0.9) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }

        // Light header when over white sections
        let inLight = false;
        lightSections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            inLight = true;
          }
        });
        if (inLight) {
          header.classList.add("header-light");
        } else {
          header.classList.remove("header-light");
        }

        // Gold header when in Connect section
        if (connectSection) {
          const rect = connectSection.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            header.classList.add("header-gold");
          } else {
            header.classList.remove("header-gold");
          }
        }
      },
      { passive: true }
    );
  }

  // ============================================
  // 9. SMOOTH SECTION TRANSITIONS (gradient blends)
  // ============================================
  function initSectionTransitions() {
    const sections = document.querySelectorAll(".section, .focus-section");

    sections.forEach((section) => {
      const next = section.nextElementSibling;
      if (!next) return;

      const sectionBg = getComputedStyle(section).backgroundColor;
      const nextBg = getComputedStyle(next).backgroundColor;

      // Only add transition if colors differ
      if (sectionBg !== nextBg) {
        section.classList.add("has-transition");
      }
    });
  }

  // ============================================
  // 10. SKILL TAGS STAGGER ANIMATION
  // ============================================
  function initSkillTags() {
    const skillLists = document.querySelectorAll(".skill-list");

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const tags = entry.target.querySelectorAll(".skill-tag");
            tags.forEach((tag, i) => {
              tag.style.transitionDelay = `${i * 0.05}s`;
              tag.classList.add("tag-revealed");
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    skillLists.forEach((list) => skillObserver.observe(list));
  }

  // ============================================
  // HERO PARTICLES (quiet gold dots behind the hero)
  // ============================================
  function initHeroParticles() {
    const hero = document.querySelector(".hero");
    if (!hero || prefersReducedMotion) return;

    const canvas = document.createElement("canvas");
    canvas.classList.add("hero-particles");
    hero.insertBefore(canvas, hero.firstChild);
    const ctx = canvas.getContext("2d");
    let particles = [];
    let running = true;

    function setup() {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
      const count = Math.floor((canvas.width * canvas.height) / 18000);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.3 + 0.1,
      }));
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 184, 0, ${p.alpha})`;
        ctx.fill();
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
      });
      for (let i = 0; i < particles.length; i++) {
        for (let k = i + 1; k < particles.length; k++) {
          const dx = particles[i].x - particles[k].x;
          const dy = particles[i].y - particles[k].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[k].x, particles[k].y);
            ctx.strokeStyle = `rgba(255, 184, 0, ${0.05 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    setup();
    draw();
    window.addEventListener("resize", setup);

    // Stop drawing when the hero is off screen
    new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && !running) {
        running = true;
        draw();
      } else if (!visible) {
        running = false;
      }
    }).observe(hero);
  }

  // ============================================
  // NUMBER COUNTERS (count up once when scrolled into view)
  // The real values are in the HTML, so they still show without JavaScript.
  // ============================================
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (prefersReducedMotion || !counters.length) return;

    const render = (el, n) => {
      el.textContent = (el.dataset.prefix || "") + n.toLocaleString() + (el.dataset.suffix || "");
    };

    counters.forEach((el) => render(el, 0));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          const target = parseInt(el.dataset.count, 10);
          const start = performance.now();
          const duration = 1600;
          (function tick(now) {
            const t = Math.min((now - start) / duration, 1);
            const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
            render(el, Math.floor(eased * target));
            if (t < 1) requestAnimationFrame(tick);
            else render(el, target);
          })(start);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  // ============================================
  // INIT ALL
  // ============================================
  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveals();
    initHeroParticles();
    initCounters();
    initTimeline();
    initHeaderScroll();
    initSectionTransitions();
    initSkillTags();
  });
})();
