// kev-c.dev — minimal script
(function () {
  "use strict";

  // Highlight the nav link for the section currently in view.
  var links = document.querySelectorAll(".site-nav a[href^='#']");
  if (!links.length || !("IntersectionObserver" in window)) return;

  var sections = [];
  links.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ el: section, link: link });
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.style.color = s.el === entry.target ? "var(--text)" : "";
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach(function (s) {
    observer.observe(s.el);
  });
})();
