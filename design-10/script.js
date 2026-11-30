// Qadar-e-Rizq Design 10 - Bold Black Gold Impact
// BANK_DETAILS ports to a WordPress admin setting: in WordPress these values
// are read from the Qadar-e-Rizq admin setting, never hardcoded in the theme.
// The client can view and change them himself at any time from the admin panel.
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};

document.addEventListener("DOMContentLoaded", function () {
  // Fill bank detail rows from the BANK_DETAILS config object.
  document.querySelectorAll("[data-bank]").forEach(function (el) {
    var key = el.getAttribute("data-bank");
    if (BANK_DETAILS[key]) { el.textContent = BANK_DETAILS[key]; }
  });


  // Bank row copy buttons (clipboard icon at the right edge of each row)
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = btn.closest(".bank-row");
      var val = row ? row.querySelector("[data-bank]") : null;
      var text = val ? val.textContent.trim() : "";
      function done() { btn.classList.add("copied"); setTimeout(function(){ btn.classList.remove("copied"); }, 1200); }
      if (navigator.clipboard && text) { navigator.clipboard.writeText(text).then(done, done); } else { done(); }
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
  var items = document.querySelectorAll(".g-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-cat") === f;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  // FAQ accordion (if present)
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      item.classList.toggle("open");
      var ans = item.querySelector(".faq-a");
      if (ans) { ans.style.display = item.classList.contains("open") ? "block" : "none"; }
    });
  });

  // Contact form client validation + success message (no backend)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var phone = document.getElementById("cf-phone").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var msg = document.getElementById("form-msg");
      if (name.length < 2) { showMsg(msg, "Please enter your name.", false); return; }
      if (phone.length < 7) { showMsg(msg, "Please enter a valid phone number.", false); return; }
      if (message.length < 5) { showMsg(msg, "Please write a short message.", false); return; }
      showMsg(msg, "Thank you, " + name + ". Your message has been received. We will reply soon. For anything urgent, please call us on +92 321 4300144.", true);
      form.reset();
    });
  }
  function showMsg(el, text, ok) {
    el.textContent = text;
    el.className = "form-msg " + (ok ? "ok" : "err");
  }
});
