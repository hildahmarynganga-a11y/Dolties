// Mobile nav toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
burger.addEventListener('click', () => navLinks.classList.toggle('active'));

// Simulate form submission
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-message');
form.addEventListener('submit', e => {
  e.preventDefault();
  msg.textContent = 'Thanks for your message! We’ll be in touch soon.';
  form.reset();
  msg.style.color = '#3f51b5';
});
