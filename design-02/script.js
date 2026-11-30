/* Design 02 - Warm Sand Community - Qadar-e-Rizq
   BANK_DETAILS: in the WordPress build these values come from a WordPress
   admin panel setting that Qadar-e-Rizq can view and change itself.
   They are NOT hardcoded real details - no real details have been provided yet. */
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  /* Fill bank detail rows from the BANK_DETAILS config (data-bank attributes) */
  document.querySelectorAll("[data-bank]").forEach(function (el) {
    var key = el.getAttribute("data-bank");
    if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
  });

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Gallery filter */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  if (filterBtns.length && items.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var f = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = f === "all" || item.getAttribute("data-category") === f;
          item.classList.toggle("hidden", !show);
        });
      });
    });
  }

  /* FAQ accordion (used if a page includes FAQ items) */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      var a = item.querySelector(".faq-a");
      if (a) a.style.display = open ? "block" : "none";
    });
  });

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name");
      var phone = document.getElementById("cf-phone");
      var message = document.getElementById("cf-message");
      var ok = true;
      function check(field, errId, test, msg) {
        var err = document.getElementById(errId);
        if (!test(field.value.trim())) { err.textContent = msg; ok = false; }
        else { err.textContent = ""; }
      }
      check(name, "err-name", function (v) { return v.length >= 2; }, "Please enter your name.");
      check(phone, "err-phone", function (v) { return /^[+0-9][0-9\s-]{6,}/.test(v) && v.length <= 20; }, "Please enter a valid phone number.");
      check(message, "err-message", function (v) { return v.length >= 5; }, "Please write a short message.");
      var success = document.getElementById("form-success");
      if (ok) {
        success.classList.add("show");
        success.textContent = "Thank you, " + name.value.trim() + ". Your message has been noted. To reach us quickly, please call us on +92 321 4300144.";
        form.reset();
      } else {
        success.classList.remove("show");
      }
    });
  }
});
