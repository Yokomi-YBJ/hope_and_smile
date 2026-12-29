/* Hope and Smile V5 — motion + WhatsApp */
(function () {
  "use strict";
  var WA = "https://wa.me/237673907374?text=";
  function openWA(msg) {
    window.open(WA + encodeURIComponent(msg), "_blank", "noopener");
  }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Progress
  var bar = document.querySelector(".reading-progress");
  function updateProgress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Header
  var header = document.querySelector(".site-header");
  function updateHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Hero ready + parallax
  var hero = document.querySelector(".hero");
  var heroBg = document.querySelector(".hero-bg");
  var heroHalo = document.querySelector(".hero-halo");
  if (hero) {
    requestAnimationFrame(function () {
      hero.classList.add("loaded");
      setTimeout(function () { hero.classList.add("ready"); }, reduceMotion ? 0 : 120);
    });
  }
  if (!reduceMotion && heroBg) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > window.innerHeight * 1.2) return;
      var y = window.scrollY * 0.28;
      heroBg.style.transform = "translate3d(0," + y + "px,0)";
      if (heroHalo) heroHalo.style.transform = "translate3d(0," + (y * 0.55) + "px,0)";
    }, { passive: true });
  }

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var mobile = document.querySelector(".nav-mobile");
  if (toggle && mobile) {
    toggle.addEventListener("click", function () {
      var open = mobile.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobile.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Gestures
  var gestures = document.querySelectorAll(".gesture-btn");
  var customAmt = document.querySelector("#custom-amount");
  gestures.forEach(function (btn) {
    btn.addEventListener("click", function () {
      gestures.forEach(function (b) { b.classList.remove("selected"); });
      btn.classList.add("selected");
      if (customAmt) customAmt.value = "";
    });
  });
  if (customAmt) {
    customAmt.addEventListener("input", function () {
      gestures.forEach(function (b) { b.classList.remove("selected"); });
    });
  }

  // Donate
  var donateForm = document.querySelector("#donate-form");
  if (donateForm) {
    donateForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var selected = document.querySelector(".gesture-btn.selected");
      var type = selected ? selected.getAttribute("data-type") : "Don libre";
      var amount = selected ? selected.getAttribute("data-amount") : "";
      if (customAmt && customAmt.value) {
        amount = customAmt.value;
        type = "Don libre";
      }
      var msg = "Bonjour Hope and Smile,\n\nJe souhaite soutenir l'association.\nType : " + type;
      if (amount) msg += "\nMontant : " + amount + " FCFA";
      msg += "\n\nMerci de me guider pour finaliser mon geste.";
      openWA(msg);
    });
  }

  // Member
  var memberForm = document.querySelector("#member-form");
  if (memberForm) {
    memberForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (memberForm.querySelector("[name=name]") || {}).value || "";
      var phone = (memberForm.querySelector("[name=phone]") || {}).value || "";
      var city = (memberForm.querySelector("[name=city]") || {}).value || "Douala";
      var motiv = (memberForm.querySelector("[name=motivation]") || {}).value || "";
      var msg = "Bonjour Hope and Smile,\n\nJe souhaite rejoindre l'association en tant que membre.\n\nNom : " + name + "\nTelephone : " + phone + "\nVille : " + city;
      if (motiv) msg += "\nMotivation : " + motiv;
      msg += "\n\nMerci de me recontacter.";
      openWA(msg);
      memberForm.reset();
    });
  }

  // Contact
  var contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (contactForm.querySelector("[name=name]") || {}).value || "";
      var subject = (contactForm.querySelector("[name=subject]") || {}).value || "Contact";
      var message = (contactForm.querySelector("[name=message]") || {}).value || "";
      openWA("Bonjour Hope and Smile,\n\nSujet : " + subject + "\nNom : " + name + "\n\n" + message);
    });
  }

  document.querySelectorAll("[data-wa-partner]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      openWA("Bonjour Hope and Smile,\n\nJe souhaite devenir partenaire de l'association. Merci de me recontacter pour en discuter.");
    });
  });

  // Gallery
  var filters = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-category") === f;
        if (show) {
          item.classList.remove("is-hiding");
          item.style.display = "";
        } else {
          item.classList.add("is-hiding");
          setTimeout(function () {
            if (item.classList.contains("is-hiding")) item.style.display = "none";
          }, 380);
        }
      });
    });
  });

  // Reveals
  var reveals = document.querySelectorAll(".reveal, .reveal-stagger, .reveal-cards, .reveal-portrait");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Word lights
  var words = document.querySelectorAll(".word-light");
  if (words.length && "IntersectionObserver" in window) {
    var wObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("on");
          wObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    words.forEach(function (w) { wObs.observe(w); });
  }

  // Counters
  var counters = document.querySelectorAll(".num[data-target]");
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10);
    var start = performance.now();
    var dur = 1500;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && counters.length) {
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cObs.observe(c); });
  }

  // Sticky scene
  var stories = document.querySelectorAll(".sticky-story");
  var stickyImgs = document.querySelectorAll(".sticky-visual img");
  if (stories.length && stickyImgs.length && window.matchMedia("(min-width: 960px)").matches) {
    function updateSticky() {
      var mid = window.innerHeight * 0.45;
      var best = 0;
      var bestDist = Infinity;
      stories.forEach(function (story, i) {
        var rect = story.getBoundingClientRect();
        var center = rect.top + rect.height / 2;
        var dist = Math.abs(center - mid);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      stories.forEach(function (s, i) { s.classList.toggle("active", i === best); });
      stickyImgs.forEach(function (img, i) { img.classList.toggle("active", i === best); });
    }
    window.addEventListener("scroll", updateSticky, { passive: true });
    updateSticky();
  }

  // Active nav
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-desktop a, .nav-mobile a");
  function highlightNav() {
    var current = "";
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute("id");
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", highlightNav, { passive: true });
})();
