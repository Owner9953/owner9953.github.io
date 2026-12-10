/* ============================================================
   Owner9953 — portfolio behaviour
   Plain JavaScript. No libraries, no build step.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------------------------------
     Theme toggle (dark / light)
     -------------------------------------------------------- */
  var themeToggle = document.querySelector("[data-theme-toggle]");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* --------------------------------------------------------
     Mobile menu
     -------------------------------------------------------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var navList = document.getElementById("primary-nav");

  function closeMenu() {
    if (!menuToggle || !navList) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navList.classList.remove("is-open");
  }

  if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
      var open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      navList.classList.toggle("is-open", !open);
    });

    navList.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (
        navList.classList.contains("is-open") &&
        !event.target.closest(".nav-bar")
      ) {
        closeMenu();
      }
    });
  }

  /* --------------------------------------------------------
     Sticky header state + back-to-top button
     -------------------------------------------------------- */
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-shown", y > 600);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* --------------------------------------------------------
     Active section highlight in the nav
     -------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible.set(entry.target.id, entry.isIntersecting);
        });

        var current = null;
        sections.forEach(function (section) {
          if (visible.get(section.id)) current = section.id;
        });

        if (current) setActive(current);
        else if (window.scrollY < 200) setActive("home");
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* --------------------------------------------------------
     Scroll reveal
     -------------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* --------------------------------------------------------
     Counters — animate once when they scroll into view
     -------------------------------------------------------- */
  var counters = document.querySelectorAll("[data-count-to]");

  function runCounter(el) {
    var target = parseFloat(el.getAttribute("data-count-to")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";

    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }

    var start = null;
    var duration = 1600;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  if (!counters.length) {
    /* nothing to do */
  } else if (reduceMotion) {
    /* No animation: show the final numbers right away. */
    counters.forEach(function (counter) {
      var value = parseFloat(counter.getAttribute("data-count-to")) || 0;
      counter.textContent = value + (counter.getAttribute("data-suffix") || "");
    });
  } else if (!("IntersectionObserver" in window)) {
    counters.forEach(runCounter);
  } else {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  /* --------------------------------------------------------
     FAQ accordion (one open at a time, keyboard friendly)
     -------------------------------------------------------- */
  var faqButtons = Array.prototype.slice.call(
    document.querySelectorAll(".faq-q")
  );

  function closeFaq(button) {
    var panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", "false");
    if (panel) panel.style.maxHeight = "0px";
    var item = button.closest(".faq-item");
    if (item) item.classList.remove("is-open");
  }

  function openFaq(button) {
    var panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", "true");
    if (panel) panel.style.maxHeight = panel.scrollHeight + 40 + "px";
    var item = button.closest(".faq-item");
    if (item) item.classList.add("is-open");
  }

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      faqButtons.forEach(closeFaq);
      if (!isOpen) openFaq(button);
    });
  });

  /* Keep an open panel the right height after a resize. */
  var resizeTimer;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      faqButtons.forEach(function (button) {
        var panel = document.getElementById(
          button.getAttribute("aria-controls")
        );
        if (panel && button.getAttribute("aria-expanded") === "true") {
          panel.style.maxHeight = panel.scrollHeight + 40 + "px";
        }
      });
    }, 150);
  });

  /* --------------------------------------------------------
     Footer year
     -------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
