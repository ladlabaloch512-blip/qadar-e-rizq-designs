// Design 07 - Brick and Wheat

// BANK_DETAILS: Donate page bank details.
// In production these values are NOT hardcoded in the site code - they port to a
// WordPress admin setting that Qadar-e-Rizq can view and change itself at any time.
// Until the client enters real details there, the approved placeholders below are shown.
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  // Fill bank detail rows from the BANK_DETAILS config (data-bank attributes)
  document.querySelectorAll("[data-bank]").forEach(function (el) {
    var key = el.getAttribute("data-bank");
    if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
  });

  // Donate bank-row copy buttons: copy the row value to the clipboard
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var val = row ? row.querySelector(".val") : null;
      if (!val) return;
      var text = val.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      }
      btn.setAttribute("aria-label", "Copied");
      setTimeout(function () { btn.setAttribute("aria-label", "Copy"); }, 1500);
    });
  });

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Gallery filter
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

  // FAQ accordion (used if a page includes FAQ items)
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var open = item.classList.toggle("open");
      var ans = item.querySelector(".faq-a");
      if (ans) ans.style.display = open ? "block" : "none";
    });
  });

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
