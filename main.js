// ── Mobile Nav Toggle ──
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close nav when a link is clicked
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Animated Counter ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Trigger counters when the stats section enters view
const statNumbers = document.querySelectorAll('.stat-number');

if (statNumbers.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  statNumbers.forEach(el => observer.observe(el));
}

// ── Subtle scroll shadow on nav ──
const navWrapper = document.querySelector('.nav-wrapper');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navWrapper?.classList.add('scrolled');
  } else {
    navWrapper?.classList.remove('scrolled');
  }
}, { passive: true });

// ── Fade-in on scroll for cards ──
const fadeEls = document.querySelectorAll('.pillar-card, .board-card, .stat');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${(i % 4) * 80}ms`;
      entry.target.classList.add('fade-in');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  // Small delay so CSS transitions don't fire on page load
  setTimeout(() => {
    fadeEls.forEach(el => {
      if (!el.classList.contains('fade-in')) {
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      }
    });
  }, 100);
});

// Inject fade-in class styles
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 1 !important; transform: translateY(0) !important; }
  .nav-wrapper.scrolled { box-shadow: 0 4px 24px rgba(0,0,0,.25); }
`;
document.head.appendChild(style);
