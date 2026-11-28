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
  // INIT ALL
  // ============================================
  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveals();
    initTimeline();
    initHeaderScroll();
    initSectionTransitions();
    initSkillTags();
  });
})();
