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
     Theme menu (choose one of six themes by name)
     -------------------------------------------------------- */
  var THEMES = ["dark", "light", "midnight", "cyber", "forest", "sunset"];
  var THEME_LABELS = {
    dark: "Dark",
    light: "Light",
    midnight: "Midnight",
    cyber: "Cyber",
    forest: "Forest",
    sunset: "Sunset",
  };
  var themeMenu = document.querySelector("[data-theme-menu]");
  var themeToggle = document.querySelector("[data-theme-toggle]");
  var themeOptions = themeMenu
    ? Array.prototype.slice.call(
        themeMenu.querySelectorAll("[data-theme-value]")
      )
    : [];

  function normalizeTheme(theme) {
    return THEMES.indexOf(theme) >= 0 ? theme : "dark";
  }

  function applyTheme(theme) {
    theme = normalizeTheme(theme);
    document.documentElement.setAttribute("data-theme", theme);
    themeOptions.forEach(function (btn) {
      var val = btn.getAttribute("data-theme-value");
      var selected = val === theme;
      btn.setAttribute("aria-selected", String(selected));
      btn.classList.toggle("is-active", selected);
    });
    if (themeToggle) {
      themeToggle.setAttribute("title", THEME_LABELS[theme]);
      themeToggle.setAttribute(
        "aria-label",
        "Theme: " + THEME_LABELS[theme] + ". Open theme menu"
      );
    }
  }

  function setMenuOpen(open) {
    if (!themeToggle || !themeMenu) return;
    themeToggle.setAttribute("aria-expanded", String(open));
    var list = themeMenu.querySelector(".theme-menu-list");
    if (list) list.hidden = !open;
    if (open) {
      var selected =
        themeOptions.filter(function (btn) {
          return btn.getAttribute("aria-selected") === "true";
        })[0] || themeOptions[0];
      if (selected) selected.focus();
    }
  }

  function selectTheme(theme) {
    applyTheme(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    setMenuOpen(false);
    if (themeToggle) themeToggle.focus();
  }

  if (themeToggle && themeMenu) {
    themeToggle.addEventListener("click", function () {
      var open = themeToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    themeOptions.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectTheme(btn.getAttribute("data-theme-value"));
      });
    });

    var list = themeMenu.querySelector(".theme-menu-list");
    if (list) {
      list.addEventListener("keydown", function (event) {
        var current = document.activeElement;
        var idx = themeOptions.indexOf(current);
        if (event.key === "ArrowDown") {
          event.preventDefault();
          var next = themeOptions[(idx + 1) % themeOptions.length];
          if (next) next.focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          var prev =
            themeOptions[
              (idx - 1 + themeOptions.length) % themeOptions.length
            ];
          if (prev) prev.focus();
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (current && current.getAttribute("data-theme-value")) {
            selectTheme(current.getAttribute("data-theme-value"));
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          setMenuOpen(false);
          if (themeToggle) themeToggle.focus();
        }
      });
    }

    themeToggle.addEventListener("keydown", function (event) {
      if (
        event.key === "ArrowDown" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        event.preventDefault();
        setMenuOpen(true);
      }
    });

    document.addEventListener("click", function (event) {
      if (!themeMenu.contains(event.target)) setMenuOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }

  /* Sync menu label with the theme set by the inline head script. */
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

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
  var sectionPaths = {
    "/": "home",
    "/home": "home",
    "/work": "work",
    "/about": "about",
    "/gallery": "gallery",
    "/faq": "faq",
    "/community": "community",
  };

  function sectionIdFromPath(pathname) {
    var p = (pathname || "/").replace(/\/+$/, "");
    if (p === "") p = "/";
    return sectionPaths[p] || null;
  }

  function pathForSection(id) {
    return id === "home" ? "/" : "/" + id;
  }

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".nav-links a")
  ).filter(function (link) {
    var href = link.getAttribute("href");
    if (!href) return false;
    try {
      return !!sectionIdFromPath(
        new URL(href, location.origin).pathname
      );
    } catch (e) {
      return false;
    }
  });
  var sections = navLinks
    .map(function (link) {
      var href = link.getAttribute("href");
      try {
        return document.getElementById(
          sectionIdFromPath(new URL(href, location.origin).pathname)
        );
      } catch (e) {
        return null;
      }
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      var linkId = null;
      try {
        linkId = sectionIdFromPath(new URL(href, location.origin).pathname);
      } catch (e) {}
      var match = linkId === id;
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

        if (current) {
          setActive(current);
          var targetPath = pathForSection(current);
          if (location.pathname !== targetPath) {
            try {
              history.replaceState({ section: current }, "", targetPath);
            } catch (e) {}
          }
        } else if (window.scrollY < 200) {
          setActive("home");
          if (location.pathname !== "/") {
            try {
              history.replaceState({ section: "home" }, "", "/");
            } catch (e) {}
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* --------------------------------------------------------
     Section focus and announcements
     Move focus to the new section heading and tell screen
     readers which section they landed in.
     -------------------------------------------------------- */
  var liveRegion = document.getElementById("sr-status");
  var SECTION_LABELS = {
    home: "Home",
    work: "What I do",
    about: "About",
    gallery: "Gallery",
    faq: "FAQ",
    community: "Community",
  };

  function focusSection(id) {
    var target = document.getElementById(id);
    if (!target) return;
    var heading = target.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    if (liveRegion) {
      liveRegion.textContent =
        (SECTION_LABELS[id] || id) + " section loaded";
    }
  }

  /* --------------------------------------------------------
     Clean URL navigation (pushState) for in-page sections
     -------------------------------------------------------- */
  document.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;
    var url;
    try {
      url = new URL(href, location.origin);
    } catch (e) {
      return;
    }
    if (url.origin !== location.origin) return;
    var id = sectionIdFromPath(url.pathname);
    if (!id) return;
    event.preventDefault();
    if (url.pathname !== location.pathname) {
      try {
        history.pushState({ section: id }, "", url.pathname);
      } catch (e) {}
    } else {
      try {
        history.replaceState({ section: id }, "", url.pathname);
      } catch (e) {}
    }
    var target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
    setActive(id);
    closeMenu();
    focusSection(id);
  });

  /* Scroll to the section named in the URL on first load. */
  (function initialScroll() {
    var id = sectionIdFromPath(location.pathname);
    if (!id || id === "home") return;
    function go() {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "auto" });
    }
    if (document.readyState === "complete") {
      setTimeout(go, 60);
    } else {
      window.addEventListener("load", function () {
        setTimeout(go, 60);
      });
    }
  })();

  window.addEventListener("popstate", function () {
    var id = sectionIdFromPath(location.pathname);
    if (!id) return;
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    } else {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
    setActive(id);
    focusSection(id);
  });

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
     Gallery lightbox (native dialog, no dependencies)
     -------------------------------------------------------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxCount = document.getElementById("lightbox-count");
  var shotButtons = Array.prototype.slice.call(
    document.querySelectorAll(".shot-open")
  );
  var currentShot = 0;
  var lastShotButton = null;

  function shotData(index) {
    var button = shotButtons[index];
    var card = button.closest(".shot");
    var img = card.querySelector(".shot-media img");
    var title = card.querySelector(".shot-body h3");
    var sub = card.querySelector(".shot-body p");
    var caption = title ? title.textContent.trim() : "";
    if (sub) caption += " — " + sub.textContent.trim();
    return { img: img, caption: caption };
  }

  function renderShot(index) {
    var data = shotData(index);
    lightboxImg.src = data.img.currentSrc || data.img.src;
    lightboxImg.alt = data.img.alt;
    lightboxCaption.textContent = data.caption;
    lightboxCount.textContent =
      String(index + 1) + " / " + String(shotButtons.length);
  }

  function openShot(index, trigger) {
    if (!lightbox || !shotButtons.length) return;
    currentShot = (index + shotButtons.length) % shotButtons.length;
    lastShotButton = trigger || shotButtons[currentShot];
    renderShot(currentShot);

    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }

    document.body.classList.add("lightbox-open");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeShot() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function" && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
    document.body.classList.remove("lightbox-open");
    if (lastShotButton) lastShotButton.focus();
  }

  function stepShot(direction) {
    if (!lightbox || !lightbox.open || !shotButtons.length) return;
    currentShot =
      (currentShot + direction + shotButtons.length) % shotButtons.length;
    renderShot(currentShot);
  }

  if (lightbox) {
    var lightboxClose = lightbox.querySelector(".lightbox-close");
    var lightboxPrev = lightbox.querySelector(".lightbox-prev");
    var lightboxNext = lightbox.querySelector(".lightbox-next");

    if (lightboxClose) lightboxClose.addEventListener("click", closeShot);
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        stepShot(-1);
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        stepShot(1);
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeShot();
    });

    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepShot(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepShot(1);
      }
    });

    lightbox.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      if (lastShotButton) lastShotButton.focus();
    });
  }

  shotButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      openShot(index, button);
    });
  });

  /* --------------------------------------------------------
     Footer year
     -------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
