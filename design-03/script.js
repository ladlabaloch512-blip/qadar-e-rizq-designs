/* Qadar-e-Rizq - Design 03 "Midnight Lahore" */

/* ------------------------------------------------------------------
   BANK_DETAILS config
   In the WordPress build these values come from a single admin
   setting that Qadar-e-Rizq can view and change itself from the
   WordPress admin panel (they are never hardcoded in page markup).
   The Donate page rows below are filled from this object through
   their data-bank attributes.
------------------------------------------------------------------- */
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {

  /* Fill Donate page bank rows from the BANK_DETAILS config */
  document.querySelectorAll("[data-bank]").forEach(function (el) {
    var key = el.getAttribute("data-bank");
    if (BANK_DETAILS[key]) { el.textContent = BANK_DETAILS[key]; }
  });

  /* Donate page: copy buttons copy their bank row's value */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var val = row ? row.querySelector(".bank-value") : null;
      var text = val ? val.textContent.trim() : "";
      if (!text) { return; }
      function done() {
        btn.style.background = "rgba(212,175,55,.45)";
        setTimeout(function () { btn.style.background = ""; }, 1200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  /* Mobile navigation toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Gallery filter (Gallery page) */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  if (filterBtns.length && items.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        items.forEach(function (item) {
          var show = cat === "all" || item.getAttribute("data-category") === cat;
          item.hidden = !show;
        });
      });
    });
  }

  /* FAQ accordion (where present) */
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".faq-item");
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* Contact form: client-side validation + success message (no backend) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      function check(id, errorId, test) {
        var field = document.getElementById(id);
        var err = document.getElementById(errorId);
        var ok = test(field.value.trim());
        field.classList.toggle("field-error", !ok);
        if (err) { err.style.display = ok ? "none" : "block"; }
        if (!ok) { valid = false; }
        return field;
      }

      check("cf-name", "err-name", function (v) { return v.length >= 2; });
      check("cf-phone", "err-phone", function (v) { return /^[+0-9][0-9\s-]{6,}$/.test(v); });
      check("cf-message", "err-message", function (v) { return v.length >= 5; });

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
