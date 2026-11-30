/* Qadar-e-Rizq - Design 08 "Royal Green Editorial" - script.js
   Mobile nav toggle + contact form client validation.
   The Donate page has no gallery filter and no FAQ in the design pictures,
   so neither is wired here. */

/* ------------------------------------------------------------------
   BANK_DETAILS config object.
   In the WordPress build these four values are a WordPress admin
   setting that Qadar-e-Rizq can view and change himself from the
   admin panel (they are NOT hardcoded content). The Donate page
   renders them from the data-bank attributes on its bank rows, which
   are filled from this object, so porting to WordPress means feeding
   the same fields from the admin setting instead.
------------------------------------------------------------------- */
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  /* Fill the Donate page bank rows from BANK_DETAILS */
  var bankMap = {
    "data-bank-name": BANK_DETAILS.bankName,
    "data-bank-title": BANK_DETAILS.accountTitle,
    "data-bank-number": BANK_DETAILS.accountNumber,
    "data-bank-iban": BANK_DETAILS.iban
  };
  Object.keys(bankMap).forEach(function (attr) {
    var el = document.querySelector("[" + attr + "]");
    if (el) { el.textContent = bankMap[attr]; }
  });

  /* Donate bank rows: copy buttons copy the row value */
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var val = row ? row.querySelector(".val") : null;
      if (val && navigator.clipboard) { navigator.clipboard.writeText(val.textContent.trim()); }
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
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    var success = document.getElementById("form-success");
    function setInvalid(id, bad) {
      var field = document.getElementById(id);
      if (field) { field.closest(".field").classList.toggle("invalid", bad); }
      return !bad;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var phone = document.getElementById("cf-phone").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var ok = true;
      ok = setInvalid("cf-name", name.length < 2) && ok;
      ok = setInvalid("cf-phone", !/^\+?[0-9\s\-()]{7,20}$/.test(phone)) && ok;
      ok = setInvalid("cf-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && ok;
      ok = setInvalid("cf-message", message.length < 5) && ok;
      if (ok) {
        form.reset();
        success.classList.add("show");
        success.setAttribute("tabindex", "-1");
        success.focus();
      } else {
        success.classList.remove("show");
      }
    });
    form.addEventListener("input", function (e) {
      var wrap = e.target.closest(".field");
      if (wrap) { wrap.classList.remove("invalid"); }
    });
  }
});
