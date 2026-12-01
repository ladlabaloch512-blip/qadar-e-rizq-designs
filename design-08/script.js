/* Qadar-e-Rizq - Design 08 - script.js. BANK_DETAILS stays here only, unrendered (admin setting in WP build). */
var BANK_DETAILS = { bankName: "", accountTitle: "", accountNumber: "", iban: "" };
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
  }
  /* FAQ accordion */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item"); var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  /* Gallery filters */
  var pills = document.querySelectorAll(".filter-pill");
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pills.forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      var f = pill.getAttribute("data-filter");
      document.querySelectorAll(".g-item").forEach(function (item) {
        item.hidden = !(f === "all" || item.getAttribute("data-cat") === f);
      });
    });
  });
  /* Gallery lightbox */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = null, lbCap = document.getElementById("lb-cap");
    function ensureLbImg() { if (!lbImg) { lbImg = document.createElement("img"); lbImg.id = "lb-img"; lbImg.alt = ""; lbCap.parentNode.insertBefore(lbImg, lbCap); } }
    var visible = function () { return Array.prototype.filter.call(document.querySelectorAll(".g-item"), function (i) { return !i.hidden; }); };
    var idx = 0;
    function show(i) { var items = visible(); if (!items.length) return; idx = (i + items.length) % items.length; var b = items[idx].querySelector(".g-open"); ensureLbImg(); lbImg.src = b.getAttribute("data-full"); lbImg.alt = b.querySelector("img").alt; lbCap.textContent = b.getAttribute("data-caption"); }
    document.querySelectorAll(".g-open").forEach(function (b) { b.addEventListener("click", function () { lb.hidden = false; show(visible().indexOf(b.closest(".g-item"))); }); });
    lb.querySelector(".lb-close").addEventListener("click", function () { lb.hidden = true; });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    document.addEventListener("keydown", function (e) { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.hidden = true; });
  }
  /* Contact form validation */
  var form = document.getElementById("contact-form");
  if (form) {
    var success = document.getElementById("form-success");
    function setInvalid(id, bad) { var f = document.getElementById(id); if (f) f.closest(".field").classList.toggle("invalid", bad); return !bad; }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var ok = true;
      ok = setInvalid("cf-name", document.getElementById("cf-name").value.trim().length < 2) && ok;
      ok = setInvalid("cf-phone", !/^\+?[0-9\s\-()]{7,20}$/.test(document.getElementById("cf-phone").value.trim())) && ok;
      ok = setInvalid("cf-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById("cf-email").value.trim())) && ok;
      ok = setInvalid("cf-message", document.getElementById("cf-message").value.trim().length < 5) && ok;
      if (ok) { form.reset(); success.classList.add("show"); } else { success.classList.remove("show"); }
    });
    form.addEventListener("input", function (e) { var w = e.target.closest(".field"); if (w) w.classList.remove("invalid"); });
  }
});
