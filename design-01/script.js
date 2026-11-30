/* Qadar-e-Rizq - Design 01 "Emerald Dastarkhwan Classic" */

/* BANK_DETAILS: Donate page bank details.
   In the WordPress build these values are NOT hardcoded in the theme:
   they are read from a single WordPress admin setting that
   Qadar-e-Rizq can view and change itself at any time
   (Snow's decision, 27 Nov 2026). This config object mirrors that
   admin setting so the static build ports directly to it.
   Until the client enters real details, the approved placeholder
   wording from the Fact Bank (Section 8a) is used. */
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  /* Fill the Donate bank rows from BANK_DETAILS (data-bank attributes). */
  document.querySelectorAll("[data-bank]").forEach(function (el) {
    var key = el.getAttribute("data-bank");
    if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
  });

  /* Donate bank-row copy buttons: copy the row's bank value text. */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var val = row ? row.querySelector("[data-bank]") : null;
      if (val && navigator.clipboard) navigator.clipboard.writeText(val.textContent.trim());
    });
  });

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Gallery filter (Gallery page filter bar) */
  var filterBtns = document.querySelectorAll(".filter-bar button");
  var items = document.querySelectorAll(".g-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        item.style.display = (f === "all" || item.getAttribute("data-cat") === f) ? "" : "none";
      });
    });
  });

  /* FAQ accordion */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
  });

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var phone = document.getElementById("cf-phone").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var error = document.getElementById("form-error");
      var success = document.getElementById("form-success");
      success.style.display = "none";
      if (name.length < 2) {
        error.textContent = "Please enter your name.";
        error.style.display = "block";
        return;
      }
      if (phone.length < 7) {
        error.textContent = "Please enter a valid phone number so we can reply to you.";
        error.style.display = "block";
        return;
      }
      if (message.length < 5) {
        error.textContent = "Please write a short message.";
        error.style.display = "block";
        return;
      }
      error.style.display = "none";
      success.style.display = "block";
      success.textContent = "Thank you, " + name + ". Your message has been received. We will reply as soon as we can. For anything urgent, please call us on +92 321 4300144.";
      form.reset();
    });
  }
});
