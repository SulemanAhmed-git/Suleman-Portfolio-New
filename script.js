/* ═══════════════════════════════════════
   PORTFOLIO JAVASCRIPT
   ═══════════════════════════════════════ */

'use strict';

// ── 1. CUSTOM CURSOR ──────────────────────
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

// RAF for smooth follower
(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
})();

// Hover boost on interactive elements
document.querySelectorAll('a, button, .project-card, .tech-badge, .about__card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});


// ── 2. STICKY NAV ────────────────────────
const nav = document.getElementById('nav');

const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  highlightNavLink();
};
window.addEventListener('scroll', onScroll, { passive: true });


// ── 3. ACTIVE NAV LINK ────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function highlightNavLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}


// ── 4. HAMBURGER MENU ────────────────────
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
  document.body.classList.toggle('menu-open');
});

// Close menu when a link is clicked
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});


// ── 5. TYPEWRITER EFFECT ─────────────────
const words = [
  'fast UIs.',
  'React apps.',
  'clean code.',
  'cool things.',
  'experiences.',
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeLoop() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    typedEl.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentWord.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}
typeLoop();


// ── 6. SCROLL REVEAL (Intersection Observer) ──
const revealEls = document.querySelectorAll(
  '.reveal-fade-up, .reveal-fade-right, .reveal-fade-left, .reveal-fade-down'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));


// ── 7. ANIMATED SKILL BARS ────────────────
const skillBars = document.querySelectorAll('.skill-bar__fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach(bar => skillObserver.observe(bar));


// ── 8. COUNTER ANIMATION ──────────────────
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = Math.ceil(duration / target);
  let current = 0;

  const timer = setInterval(() => {
    current++;
    el.textContent = current;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    }
  }, step);
}

counters.forEach(c => counterObserver.observe(c));


// ── 9. PROJECT FILTER TABS ────────────────
const filterBtns = document.querySelectorAll('.filter__btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach((card, i) => {
      const cats = card.dataset.category || '';
      const show = filter === 'all' || cats.includes(filter);

      if (show) {
        card.classList.remove('hidden');
        // Staggered re-entrance
        card.style.animationDelay = `${i * 0.06}s`;
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = '';
          card.classList.add('visible');
        });
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// ── 10. MAGNETIC BUTTON EFFECT ────────────
const magneticBtns = document.querySelectorAll('.magnetic');

magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.3;
    const dy = (e.clientY - cy) * 0.3;
    btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});


// ── 11. BUTTON RIPPLE ─────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.classList.add('ripple');
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top:  ${e.clientY - rect.top - size / 2}px;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});


// ── 12. CONTACT FORM VALIDATION ───────────
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

const validators = {
  name: { el: null, error: null, check: v => v.trim().length >= 2, msg: 'Please enter your name (min. 2 characters).' },
  email: { el: null, error: null, check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
  subject: { el: null, error: null, check: v => v.trim().length >= 3, msg: 'Please enter a subject (min. 3 characters).' },
  message: { el: null, error: null, check: v => v.trim().length >= 10, msg: 'Please write a message (min. 10 characters).' },
};

Object.keys(validators).forEach(key => {
  validators[key].el = document.getElementById(key);
  validators[key].error = document.getElementById(key + 'Error');
});

function validateField(key) {
  const { el, error, check, msg } = validators[key];
  const valid = check(el.value);
  el.classList.toggle('error', !valid);
  error.textContent = valid ? '' : msg;
  return valid;
}

// Live validation on blur
Object.keys(validators).forEach(key => {
  validators[key].el.addEventListener('blur', () => validateField(key));
  validators[key].el.addEventListener('input', () => {
    if (validators[key].el.classList.contains('error')) validateField(key);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const allValid = Object.keys(validators).map(validateField).every(Boolean);

  if (allValid) {
    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.querySelector('.btn__text').textContent = 'Sending…';

    // Real email sending via FormSubmit
    fetch("https://formsubmit.co/ajax/suleman1912004@gmail.com", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
        _subject: "New Portfolio Message!"
      })
    })
      .then(response => response.json())
      .then(data => {
        form.reset();
        btn.disabled = false;
        btn.querySelector('.btn__text').textContent = 'Send Message';
        formSuccess.classList.add('show');
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      })
      .catch(error => {
        console.error(error);
        btn.disabled = false;
        btn.querySelector('.btn__text').textContent = 'Error! Try Emailing Directly';
      });
  }
});


// ── 13. SMOOTH SCROLL for older browsers ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── 14. PAGE LOAD ANIMATION ───────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  // Trigger hero reveals immediately
  document.querySelectorAll('.hero .reveal-fade-up').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
  document.querySelectorAll('.hero .reveal-fade-left').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 200);
  });
});


// ── 15. FLOATING BADGE TILT on hero hover ─
const heroVisual = document.querySelector('.hero__visual');
if (heroVisual) {
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width * 18;
    const dy = (e.clientY - cy) / rect.height * 18;
    heroVisual.style.transform = `perspective(800px) rotateY(${dx}deg) rotateX(${-dy}deg)`;
  });
  heroVisual.addEventListener('mouseleave', () => {
    heroVisual.style.transform = '';
    heroVisual.style.transition = 'transform 0.6s ease';
  });
  heroVisual.addEventListener('mouseenter', () => {
    heroVisual.style.transition = 'transform 0.1s linear';
  });
}
