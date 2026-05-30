// ===== NEOPRINT.IN – MAIN JS =====

// NAV scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger?.addEventListener('click', () => {
  mobileMenu?.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.service-card, .why-card, .portfolio-card, .faq-item, .step, .stat-big');
fadeEls.forEach(el => el.classList.add('fade-in'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// Portfolio filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioCards.forEach(card => {
      const cat = card.dataset.category || '';
      card.classList.toggle('hidden', filter !== 'all' && !cat.includes(filter));
    });
  });
});

// Contact form → WhatsApp
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name')?.value || '';
  const business = document.getElementById('business')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const phone = document.getElementById('phone')?.value || '';
  const service = document.getElementById('service')?.value || '';
  const message = document.getElementById('message')?.value || '';
  const text = `Hi Neoprint! 👋\n\n*Name:* ${name}\n*Business:* ${business}\n*Email:* ${email}\n*Phone:* ${phone}\n*Service:* ${service}\n*Message:* ${message}`;
  const url = `https://wa.me/917702434892?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
  form.style.display = 'none';
  if (formSuccess) formSuccess.style.display = 'block';
});
