// Design 05 - Sunrise Gold - Qadar-e-Rizq
// BANK_DETAILS is kept here only as an internal config for the future
// WordPress admin setting. Its values are never rendered on any page:
// the Donate page shows clean empty value slots until real details exist.
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle (all pages share one header)
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Gallery filter (work-area categories only)
  var filterBtns = document.querySelectorAll(".filter-btn");
  var galCards = document.querySelectorAll(".gal-card");
  if (filterBtns.length && galCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        galCards.forEach(function (card) {
          var show = cat === "all" || card.getAttribute("data-category") === cat;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  // Gallery lightbox (I-05): click to open, arrows / keyboard, Esc to close
  var lightbox = document.getElementById("lightbox");
  if (lightbox && galCards.length) {
    var lbImg = null;
    var lbCap = lightbox.querySelector("figcaption");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.alt = "";
        lbCap.parentNode.insertBefore(lbImg, lbCap);
      }
    }
    var visible = [];
    var current = 0;
    function refreshVisible() {
      visible = Array.prototype.filter.call(galCards, function (c) {
        return !c.classList.contains("hidden");
      });
    }
    function show(idx) {
      if (!visible.length) { return; }
      current = (idx + visible.length) % visible.length;
      var img = visible[current].querySelector("img");
      ensureLbImg();
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = visible[current].getAttribute("data-caption") || img.alt;
    }
    function openLb(card) {
      refreshVisible();
      lightbox.classList.add("open");
      show(visible.indexOf(card));
      document.body.style.overflow = "hidden";
    }
    function closeLb() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }
    galCards.forEach(function (card) {
      card.addEventListener("click", function () { openLb(card); });
    });
    lightbox.querySelector(".lb-close").addEventListener("click", closeLb);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) { closeLb(); } });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) { return; }
      if (e.key === "Escape") { closeLb(); }
      if (e.key === "ArrowLeft") { show(current - 1); }
      if (e.key === "ArrowRight") { show(current + 1); }
    });
  }

  // FAQ accordion (Donate page)
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) { panel.classList.toggle("open", !open); }
    });
  });

  // Print the bank details (I-10)
  var printBtn = document.getElementById("print-bank");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  // Contact form client validation + success message (no backend)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      function check(input, errId, test) {
        var err = document.getElementById(errId);
        var ok = test(input.value.trim());
        if (err) { err.style.display = ok ? "none" : "block"; }
        if (!ok) { valid = false; }
      }
      check(document.getElementById("cf-name"), "err-name", function (v) { return v.length >= 2; });
      check(document.getElementById("cf-phone"), "err-phone", function (v) { return v.replace(/[^0-9]/g, "").length >= 10; });
      check(document.getElementById("cf-message"), "err-message", function (v) { return v.length >= 5; });
      var success = document.getElementById("form-success");
      if (valid) {
        if (success) { success.style.display = "block"; }
        form.reset();
      } else if (success) {
        success.style.display = "none";
      }
    });
  }
});
