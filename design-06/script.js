// Design 06 Teal Compassion - Qadar-e-Rizq
// BANK_DETAILS ports to a WordPress admin setting: the client edits these values
// in the admin panel (Snow's decision, 27 Nov 2026); they are never hardcoded in final WordPress markup.
const BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};
document.querySelectorAll("[data-bank]").forEach(function (el) {
  var key = el.getAttribute("data-bank");
  if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
});
// Bank row copy buttons (clipboard icon at the right edge of every bank row)
document.querySelectorAll(".copy-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var key = btn.getAttribute("data-copy");
    var val = BANK_DETAILS[key] || "";
    function done() {
      btn.classList.add("copied");
      btn.setAttribute("aria-label", "Copied");
      setTimeout(function () { btn.classList.remove("copied"); }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(done, done);
    } else { done(); }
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
    items.forEach(function (it) {
      var show = f === "all" || it.getAttribute("data-cat") === f;
      it.classList.toggle("hidden", !show);
    });
  });
});
// FAQ accordion (if present)
document.querySelectorAll(".faq-q").forEach(function (q) {
  q.addEventListener("click", function () {
    var item = q.parentElement;
    item.classList.toggle("open");
    var ans = item.querySelector(".faq-a");
    if (ans) ans.style.display = item.classList.contains("open") ? "block" : "none";
  });
});
// Contact form validation + success (no backend)
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var phone = document.getElementById("cf-phone").value.trim();
    var msg = document.getElementById("cf-message").value.trim();
    var out = document.getElementById("form-msg");
    if (!name || !phone || !msg) {
      out.textContent = "Please fill in your name, phone and message before sending.";
      out.classList.add("show");
      return;
    }
    out.textContent = "Thank you, " + name + ". Your message has been received. We will reply soon. For anything urgent, please call us on +92 321 4300144.";
    out.classList.add("show");
    form.reset();
  });
}
