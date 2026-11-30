// Design 05 - Sunrise Gold - Qadar-e-Rizq
// BANK_DETAILS ports to a WordPress admin setting: in the WordPress build these
// values are read from the Qadar-e-Rizq admin panel setting (not hardcoded),
// so the client can view and change them himself at any time.
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  // Fill bank detail rows from the BANK_DETAILS config object via data attributes.
  var rows = document.querySelectorAll("[data-bank-field]");
  rows.forEach(function (row) {
    var field = row.getAttribute("data-bank-field");
    if (BANK_DETAILS[field]) {
      row.textContent = BANK_DETAILS[field];
    }
  });

  // Bank row copy buttons (Donate page)
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var field = row ? row.querySelector("[data-bank-field]") : null;
      var text = field ? field.textContent.trim() : "";
      if (text && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.classList.add("copied");
          setTimeout(function () { btn.classList.remove("copied"); }, 1500);
        }, function () {});
      }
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
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Gallery filter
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

  // FAQ accordion (used on any page that includes one)
  var faqBtns = document.querySelectorAll(".faq-q");
  faqBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) { panel.style.display = open ? "none" : "block"; }
    });
  });

  // Contact form client validation + success message (no backend)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var name = document.getElementById("cf-name");
      var phone = document.getElementById("cf-phone");
      var message = document.getElementById("cf-message");
      function check(input, errId, test) {
        var err = document.getElementById(errId);
        var ok = test(input.value.trim());
        if (err) { err.style.display = ok ? "none" : "block"; }
        if (!ok) { valid = false; }
      }
      check(name, "err-name", function (v) { return v.length >= 2; });
      check(phone, "err-phone", function (v) { return v.replace(/[^0-9]/g, "").length >= 10; });
      check(message, "err-message", function (v) { return v.length >= 5; });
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
