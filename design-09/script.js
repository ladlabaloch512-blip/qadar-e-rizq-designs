// Design 09 - Soft Olive Family
// Bank details are NOT hardcoded: this config ports to a WordPress admin setting
// that Qadar-e-Rizq can view and change from the admin panel.
const BANK_DETAILS = {
  bankName: "[Bank name - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountTitle: "[Account title - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  accountNumber: "[Account number - to be added by Qadar-e-Rizq from the WordPress admin panel]",
  iban: "[IBAN - to be added by Qadar-e-Rizq from the WordPress admin panel]"
};
document.querySelectorAll('[data-bank]').forEach(function(el){
  var key = el.getAttribute('data-bank');
  if (BANK_DETAILS[key]) el.textContent = BANK_DETAILS[key];
});
// Bank-row copy buttons (clipboard icon at the right edge of every bank row)
document.querySelectorAll('.copy-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    var key = btn.getAttribute('data-copy');
    var val = BANK_DETAILS[key] || '';
    if (navigator.clipboard && val) navigator.clipboard.writeText(val).catch(function(){});
    btn.setAttribute('aria-label', 'Copied');
  });
});
// Mobile nav toggle
var toggle = document.querySelector('.nav-toggle');
var nav = document.querySelector('.main-nav');
if (toggle && nav) toggle.addEventListener('click', function(){
  var open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
// Gallery filter
var filterBtns = document.querySelectorAll('.filters button');
filterBtns.forEach(function(btn){
  btn.addEventListener('click', function(){
    filterBtns.forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var f = btn.getAttribute('data-filter');
    document.querySelectorAll('.gallery-card').forEach(function(card){
      card.style.display = (f === 'all' || card.getAttribute('data-cat') === f) ? '' : 'none';
    });
  });
});
// FAQ accordion (if present)
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click', function(){
    var a = q.parentElement.querySelector('.faq-a');
    if (a) a.hidden = !a.hidden;
  });
});
// Contact form validation + success message (no backend)
var form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', function(e){
  e.preventDefault();
  var name = form.querySelector('[name="name"]').value.trim();
  var phone = form.querySelector('[name="phone"]').value.trim();
  var msg = form.querySelector('[name="message"]').value.trim();
  var out = document.getElementById('form-msg');
  if (!name || !phone || !msg) { out.textContent = 'Please fill in your name, phone number and message.'; return; }
  out.textContent = 'Thank you, ' + name + '. Your message has been noted. Please also call us on +92 321 4300144 if your enquiry is urgent.';
  form.reset();
});
