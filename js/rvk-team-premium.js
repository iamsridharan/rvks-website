(function () {
  "use strict";

  if (!document.body.classList.contains("rvk-team-premium")) return;

  /* ─────────────────────────────────
     Intersection Observer – Scroll Reveal
     ───────────────────────────────── */
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("rvk-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  function initReveals() {
    document.querySelectorAll(".rvk-reveal, .rvk-card-reveal").forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ─────────────────────────────────
     Animated Counters (smooth easeOut)
     ───────────────────────────────── */
  function animateCounter(el, target, suffix) {
    var duration = 2200;
    var startTime = null;

    function ease(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var current = Math.floor(ease(progress) * target);
      el.textContent = current + (suffix || "");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + (suffix || "");
      }
    }

    requestAnimationFrame(step);
  }

  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var raw = el.textContent.trim();
          var suffix = "";
          if (raw.indexOf("+") !== -1) suffix = "+";
          var num = parseInt(el.getAttribute("data-count") || raw.replace(/[^0-9]/g, ""), 10);
          if (isNaN(num)) return;
          animateCounter(el, num, suffix);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  function initCounters() {
    document.querySelectorAll(".yit-counter-item h5.counter").forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ─────────────────────────────────
     Subtle Card Tilt on Hover (3D)
     ───────────────────────────────── */
  function initCardTilt() {
    var cards = document.querySelectorAll(
      ".yit-feature.style-40 .yit-feature-item"
    );
    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var tiltX = (0.5 - y) * 4;
        var tiltY = (x - 0.5) * 4;
        card.style.transform =
          "translateY(-6px) perspective(800px) rotateX(" +
          tiltX + "deg) rotateY(" + tiltY + "deg)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
        card.style.transition = "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
      });
      card.addEventListener("mouseenter", function () {
        card.style.transition = "box-shadow 0.5s ease, border-color 0.5s ease";
      });
    });
  }

  /* ─────────────────────────────────
     Magnetic cursor effect on buttons
     ───────────────────────────────── */
  function initMagnetic() {
    document.querySelectorAll(".btn.btn-pink.btn-rounded").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = (e.clientX - cx) * 0.12;
        var dy = (e.clientY - cy) * 0.12;
        btn.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ─────────────────────────────────
     Add reveal classes to elements
     ───────────────────────────────── */
  function tagElements() {
    var heroContainer = document.querySelector(".car-key-offer .container");
    if (heroContainer) heroContainer.classList.add("rvk-reveal");

    document.querySelectorAll(".yit-counter-item").forEach(function (el) {
      el.classList.add("rvk-reveal");
    });

    var teamRow = document.querySelector(".yit-feature.style-40 .row");
    if (teamRow) {
      teamRow.classList.add("rvk-stagger");
      teamRow.querySelectorAll(":scope > [class*='col-']").forEach(function (col) {
        col.classList.add("rvk-card-reveal");
      });
    }

    document.querySelectorAll(".finance-contact .yit-contact-item").forEach(function (el) {
      el.classList.add("rvk-reveal");
    });

    var sectionTitle = document.querySelector(".rvk-team-grid-section h5");
    if (sectionTitle) sectionTitle.classList.add("rvk-reveal");
  }

  /* ─────────────────────────────────
     Smooth Scroll for anchors
     ───────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.querySelector(a.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /* ─────────────────────────────────
     Modal hardening (Bootstrap-safe)
     ───────────────────────────────── */
  function initPremiumModals() {
    var modalNodes = document.querySelectorAll(".yit-feature-item .modal");
    modalNodes.forEach(function (modal) {
      // Modals nested inside transformed cards can freeze/clamp.
      // Move them to body so Bootstrap backdrop/dialog works reliably.
      if (modal.parentNode !== document.body) {
        document.body.appendChild(modal);
      }
    });

    if (window.jQuery) {
      window.jQuery(document).on("hidden.bs.modal", ".modal", function () {
        // Defensive cleanup in case any backdrop/body lock remains.
        document.querySelectorAll(".modal-backdrop").forEach(function (node) {
          node.remove();
        });
        document.body.classList.remove("modal-open");
        document.body.style.removeProperty("padding-right");
        document.body.style.removeProperty("overflow");
      });
    }
  }

  /* ─────────────────────────────────
     Init everything on DOM ready
     ───────────────────────────────── */
  function bootstrap() {
    tagElements();
    initReveals();
    initCounters();
    initCardTilt();
    initMagnetic();
    initSmoothScroll();
    initPremiumModals();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
