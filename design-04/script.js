// Design 04 - Clean White Minimal
// BANK_DETAILS ports to a WordPress admin setting: in WordPress these values are
// read from the Qadar-e-Rizq Site Settings admin panel (client-editable), never hardcoded in the theme.
var BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};
document.addEventListener('DOMContentLoaded', function () {
  // Populate bank details from config into data-attribute slots
  document.querySelectorAll('[data-bank]').forEach(function (el) {
    var key = el.getAttribute('data-bank');
    if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
  });
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Gallery filter
  var filterBtns = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      items.forEach(function (item) {
        item.style.display = (f === 'all' || item.getAttribute('data-category') === f) ? '' : 'none';
      });
    });
  });
  // FAQ accordion (if present)
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var a = q.nextElementSibling;
      if (a) a.style.display = (a.style.display === 'block') ? 'none' : 'block';
    });
  });
  // Contact form validation + success (no backend)
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var phone = form.querySelector('[name="phone"]');
      var msg = form.querySelector('[name="message"]');
      var err = form.querySelector('.form-error');
      var ok = form.querySelector('.form-success');
      var problem = '';
      if (!name.value.trim()) problem = 'Please enter your name.';
      else if (!phone.value.trim()) problem = 'Please enter your phone number.';
      else if (!msg.value.trim()) problem = 'Please enter your message.';
      if (err) err.textContent = problem;
      if (problem) return;
      if (ok) { ok.style.display = 'block'; ok.textContent = 'Thank you, ' + name.value.trim() + '. Your message has been received. We will reply soon. You can also call us on +92 321 4300144.'; }
      form.reset();
    });
  }
});
