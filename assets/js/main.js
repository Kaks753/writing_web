/**
 * MOSEGA — Main JavaScript 2026
 * Handles navigation, tabs, forms, feedback, and interactions
 */

'use strict';

/* ─────────────────────────────────
   NAVIGATION
───────────────────────────────── */
const navbar     = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobileMenu');
const hamburger  = document.querySelector('.hamburger');

function toggleNav() {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeNav() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeNav();
});

// Scroll navbar shadow
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.4)' : 'none';
}, { passive: true });

// Close mobile nav on link click (smooth scroll)
mobileMenu.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', closeNav);
});

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchors.forEach(a => {
        const href = a.getAttribute('href');
        a.style.color = href === `#${id}` ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => observer.observe(s));

/* ─────────────────────────────────
   TABS — Academic Levels
───────────────────────────────── */
function showTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => {
    p.classList.remove('active');
    p.removeAttribute('tabindex');
  });
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });

  const panel = document.getElementById('tab-' + id);
  if (panel) {
    panel.classList.add('active');
    panel.setAttribute('tabindex', '0');
  }
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
}

/* ─────────────────────────────────
   FEEDBACK FORM — type selector
───────────────────────────────── */
function setFeedbackType(btn, type) {
  document.querySelectorAll('.type-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-pressed', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-pressed', 'true');

  const note = document.getElementById('complaint-note');
  if (note) {
    if (type === 'complaint') {
      note.removeAttribute('hidden');
    } else {
      note.setAttribute('hidden', '');
    }
  }
}

/* ─────────────────────────────────
   STAR RATING
───────────────────────────────── */
let currentRating = 0;

function setStar(n) {
  currentRating = n;
  document.querySelectorAll('.star-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i < n);
  });
}

/* ─────────────────────────────────
   FEEDBACK SUBMIT
───────────────────────────────── */
function submitFeedback() {
  const name    = document.getElementById('rname')?.value?.trim() || '';
  const uni     = document.getElementById('runiversity')?.value?.trim() || '';
  const msg     = document.getElementById('rmsg')?.value?.trim() || '';
  const typeBtn = document.querySelector('.type-btn.active');
  const type    = typeBtn ? typeBtn.textContent.trim() : 'Feedback';
  const stars   = '★'.repeat(currentRating) + '☆'.repeat(5 - currentRating);

  if (!msg) {
    alert('Please share your feedback message before submitting.');
    return;
  }

  const text = encodeURIComponent(
    `Hi MOSEGA, I'd like to share my feedback:\n\n` +
    `Type: ${type}\n` +
    `Rating: ${stars}\n` +
    `Name: ${name || 'Anonymous'}\n` +
    `University/Location: ${uni || 'Not specified'}\n\n` +
    `Feedback:\n${msg}`
  );

  window.open(`https://wa.me/254745187229?text=${text}`, '_blank');
}

/* ─────────────────────────────────
   CONTACT FORM — Send via WhatsApp
───────────────────────────────── */
function sendEnquiry() {
  const name    = document.getElementById('cf-name')?.value?.trim() || '';
  const phone   = document.getElementById('cf-phone')?.value?.trim() || '';
  const service = document.getElementById('cf-service')?.value || '';
  const msg     = document.getElementById('cf-msg')?.value?.trim() || '';

  if (!name || !phone) {
    alert('Please fill in your name and phone number before sending.');
    return;
  }

  const text = encodeURIComponent(
    `Hi MOSEGA, I'd like to enquire about your services.\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    (service ? `Service of Interest: ${service}\n` : '') +
    (msg ? `\nMessage:\n${msg}` : '')
  );

  window.open(`https://wa.me/254745187229?text=${text}`, '_blank');
}

/* ─────────────────────────────────
   SMOOTH SCROLL — all anchor links
───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─────────────────────────────────
   SCROLL ANIMATIONS — Intersection Observer
───────────────────────────────── */
const animateElements = document.querySelectorAll(
  '.scard, .cat-card, .cyber-card, .why-card, .week-card, .session-card, .stage-card, .prog-card, .review-card, .fee-card, .cause-card, .pillar, .promise-item'
);

const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationName = 'fadeUp';
      entry.target.style.animationDuration = '0.5s';
      entry.target.style.animationFillMode = 'both';
      entry.target.style.animationTimingFunction = 'ease';
      animateObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

animateElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.animationDelay = `${(i % 4) * 0.07}s`;
  animateObserver.observe(el);
});

/* ─────────────────────────────────
   BACK TO TOP on logo click
───────────────────────────────── */
document.querySelector('.logo')?.addEventListener('click', (e) => {
  if (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* ─────────────────────────────────
   HELPER — Utility class for form validation
───────────────────────────────── */
function validateField(id, errorMsg) {
  const el = document.getElementById(id);
  if (!el || !el.value.trim()) {
    el?.classList.add('error');
    return false;
  }
  el.classList.remove('error');
  return true;
}

/* ─────────────────────────────────
   MPESA COPY — Copy paybill/till numbers
───────────────────────────────── */
document.querySelectorAll('.mpesa-confirm').forEach(el => {
  el.style.cursor = 'pointer';
  el.title = 'Click to copy';
  el.addEventListener('click', () => {
    const match = el.textContent.match(/\d{5,}/);
    if (match) {
      navigator.clipboard.writeText(match[0]).then(() => {
        const orig = el.textContent;
        el.textContent = '✓ Copied to clipboard!';
        setTimeout(() => { el.textContent = orig; }, 2000);
      }).catch(() => {
        // Fallback for browsers without clipboard API
        const range = document.createRange();
        range.selectNode(el);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        document.execCommand('copy');
        window.getSelection().removeAllRanges();
      });
    }
  });
});

/* ─────────────────────────────────
   PAGE LOAD — Remove initial opacity from animated items
   so they're visible before JS kicks in (progressive enhancement)
───────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Nothing else needed — CSS handles everything on initial render
  // JS only enhances interactivity
  console.log('%cMOSEGA 2026 — Research, Academic Writing & Digital Skills', 'color:#C9A84C;font-weight:bold;font-size:14px');
});
