// main.js

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Simple reveal animation using IntersectionObserver
  const sections = document.querySelectorAll('.about, .practice, .contact, .site-footer');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  sections.forEach(s => obs.observe(s));

  // Contact form (client-side only)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Basic validation
      const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
      if (!name || !email || !msg) {
        alert('Please fill all fields.');
        return;
      }
      alert('Thank you — your message was received. I will contact you shortly.');
      form.reset();
    });
  }

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
