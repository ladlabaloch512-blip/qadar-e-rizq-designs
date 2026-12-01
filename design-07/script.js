// Design 07 - Brick and Wheat

// BANK_DETAILS: Donate page bank details.
// In production these values are NOT hardcoded in the site code - they port to a
// WordPress admin setting that Qadar-e-Rizq can view and change itself at any time.
// This config is never rendered on the page; the Donate page shows the approved
// live-safe empty treatment until real details are entered in that setting.
var BANK_DETAILS = {
  bankName: "",
  accountTitle: "",
  accountNumber: "",
  iban: ""
};

document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Gallery filter - work areas only, all pills one style
  var filterBtns = document.querySelectorAll(".filter-btn");
  var galleryCards = document.querySelectorAll(".g-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-filter");
      galleryCards.forEach(function (card) {
        card.style.display = (cat === "all" || card.getAttribute("data-category") === cat) ? "" : "none";
      });
    });
  });

  // Gallery lightbox (I-05): click to open, arrows / Esc / close button
  var lightbox = document.getElementById("lightbox");
  if (lightbox && galleryCards.length) {
    var lbImg = null;
    var lbCap = lightbox.querySelector(".lb-cap");
    function ensureLbImg() {
      if (!lbImg) {
        lbImg = document.createElement("img");
        lbImg.alt = "";
        lbCap.parentNode.insertBefore(lbImg, lbCap);
      }
    }
    var current = 0;
    function visibleCards() {
      return Array.prototype.filter.call(galleryCards, function (c) { return c.style.display !== "none"; });
    }
    function show(idx) {
      var list = visibleCards();
      if (!list.length) return;
      current = ((idx % list.length) + list.length) % list.length;
      var card = list[current];
      ensureLbImg();
      lbImg.src = card.getAttribute("data-full");
      lbImg.alt = card.getAttribute("data-caption");
      lbCap.textContent = card.getAttribute("data-caption");
      lightbox.classList.add("open");
    }
    function close() { lightbox.classList.remove("open"); }
    galleryCards.forEach(function (card) {
      card.addEventListener("click", function () {
        var list = visibleCards();
        show(list.indexOf(card));
      });
    });
    lightbox.querySelector(".lb-close").addEventListener("click", close);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // Print the bank details card (I-10)
  var printBtn = document.getElementById("print-details");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  // Contact form: client-side validation + success message (no backend)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      ["cf-name", "cf-phone", "cf-message"].forEach(function (id) {
        var input = document.getElementById(id);
        var err = document.querySelector('[data-err="' + id + '"]');
        var bad = !input.value.trim() || (id === "cf-phone" && input.value.replace(/[^0-9]/g, "").length < 7);
        if (err) err.style.display = bad ? "block" : "none";
        if (bad) valid = false;
      });
      if (!valid) return;
      var success = document.getElementById("form-success");
      if (success) success.style.display = "block";
      form.reset();
    });
  }
});
