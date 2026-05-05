/* =========================================================
   Maria Feroz Portfolio — script.js
   Week 2 Task: JavaScript + Frontend Logic
   Features:
   1. Navbar scroll effect + active link highlighting
   2. Mobile hamburger menu toggle
   3. Scroll reveal animations
   4. Animated counters (About section)
   5. Skills filter (dynamic content update)
   6. Contact form validation + submission feedback
   7. Character counter (textarea)
   8. Back-to-top button
   ========================================================= */

/* ── 1. NAVBAR: scroll shrink + active link ── */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links .nav-link');

window.addEventListener('scroll', () => {
  /* Shrink nav on scroll */
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  /* Back-to-top visibility */
  backToTopBtn.classList.toggle('visible', window.scrollY > 400);

  /* Active nav link based on current section */
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

/* ── 2. HAMBURGER MENU ── */
const navToggle   = document.getElementById('navToggle');
const navLinkList = document.getElementById('navLinks');
const overlay     = document.createElement('div');

overlay.className = 'nav-overlay';
document.body.appendChild(overlay);

function closeMenu() {
  navToggle.classList.remove('open');
  navLinkList.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinkList.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  overlay.classList.toggle('active', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

overlay.addEventListener('click', closeMenu);

/* Close menu when a nav link is clicked */
navLinkList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ── 3. SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      /* Stagger sibling reveals */
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 0.08}s`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── 4. ANIMATED COUNTERS ── */
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1500;
  const step     = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, step);
}

/* ── 5. SKILLS FILTER (dynamic content update) ── */
const filterBtns  = document.querySelectorAll('.filter-btn');
const skillCards  = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    /* Update active button */
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    skillCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        /* Re-trigger reveal animation */
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), 20);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ── 6. CONTACT FORM VALIDATION ── */
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

const fields = {
  name:    { el: document.getElementById('nameInput'),    err: document.getElementById('nameError') },
  email:   { el: document.getElementById('emailInput'),   err: document.getElementById('emailError') },
  subject: { el: document.getElementById('subjectInput'), err: document.getElementById('subjectError') },
  message: { el: document.getElementById('messageInput'), err: document.getElementById('messageError') },
};

/* Live validation on blur */
Object.entries(fields).forEach(([key, field]) => {
  field.el.addEventListener('blur', () => validateField(key));
  field.el.addEventListener('input', () => {
    if (field.el.classList.contains('error')) validateField(key);
  });
});

function validateField(key) {
  const { el, err } = fields[key];
  const value = el.value.trim();
  let message = '';

  switch (key) {
    case 'name':
      if (!value)               message = 'Name is required.';
      else if (value.length < 2) message = 'Name must be at least 2 characters.';
      break;

    case 'email':
      if (!value)                             message = 'Email is required.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = 'Enter a valid email address.';
      break;

    case 'subject':
      if (!value)               message = 'Subject is required.';
      else if (value.length < 3) message = 'Subject must be at least 3 characters.';
      break;

    case 'message':
      if (!value)                message = 'Message is required.';
      else if (value.length < 10) message = 'Message must be at least 10 characters.';
      else if (value.length > 500) message = 'Message must be under 500 characters.';
      break;
  }

  if (message) {
    el.classList.add('error');
    err.textContent = message;
    return false;
  } else {
    el.classList.remove('error');
    err.textContent = '';
    return true;
  }
}

submitBtn.addEventListener('click', () => {
  /* Validate all fields */
  const results = Object.keys(fields).map(key => validateField(key));
  const allValid = results.every(Boolean);

  if (!allValid) {
    /* Shake the button to signal error */
    submitBtn.classList.add('shake');
    setTimeout(() => submitBtn.classList.remove('shake'), 500);
    return;
  }

  /* Simulate sending */
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;

  setTimeout(() => {
    /* Reset form */
    Object.values(fields).forEach(f => {
      f.el.value = '';
      f.el.classList.remove('error');
      f.err.textContent = '';
    });
    charCount.textContent = '0 / 500';

    /* Show success */
    formSuccess.style.display = 'flex';
    submitBtn.textContent = 'Send Message';
    submitBtn.disabled = false;

    /* Hide success after 5 s */
    setTimeout(() => formSuccess.style.display = 'none', 5000);
  }, 1200);
});

/* ── 7. CHARACTER COUNTER ── */
const messageInput = document.getElementById('messageInput');
const charCount    = document.getElementById('charCount');
const MAX_CHARS    = 500;

messageInput.addEventListener('input', () => {
  const len = messageInput.value.length;
  charCount.textContent = `${len} / ${MAX_CHARS}`;
  charCount.classList.toggle('over', len > MAX_CHARS);
});

/* ── 8. BACK TO TOP ── */
const backToTopBtn = document.getElementById('backToTop');

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── SMOOTH SCROLL for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});