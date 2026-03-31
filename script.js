/* D-Way Website — script.js */

// ============================================================
// NAV scroll effect
// ============================================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ============================================================
// Mobile burger menu
// ============================================================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});

document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ============================================================
// Feature phone screen switching
// ============================================================
const featureItems = document.querySelectorAll('.feature-item');
const fpNavItems = document.querySelectorAll('.fpn');

function switchScreen(screenId) {
  document.querySelectorAll('.fp-screen').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById('screen-' + screenId);
  if (target) target.classList.remove('hidden');

  featureItems.forEach(fi => {
    fi.classList.toggle('fi-active', fi.dataset.screen === screenId);
  });

  fpNavItems.forEach(fpn => {
    fpn.classList.toggle('active', fpn.dataset.target === screenId);
  });
}

featureItems.forEach(item => {
  item.addEventListener('click', () => {
    switchScreen(item.dataset.screen);
  });
});

fpNavItems.forEach(item => {
  item.addEventListener('click', () => {
    switchScreen(item.dataset.target);
  });
});

// ============================================================
// Intersection Observer — animate on scroll
// ============================================================
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => {
        el.classList.add('visible');
      }, delay);
      observer.unobserve(el);
    }
  });
}, observerOptions);

document.querySelectorAll('.problem-card, .rm-item').forEach(el => {
  observer.observe(el);
});

// ============================================================
// Smooth scroll for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ============================================================
// Community posts — staggered entrance
// ============================================================
const commPosts = document.querySelectorAll('.cpd-post');
const commObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 120);
      commObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

commPosts.forEach(post => {
  post.style.opacity = '0';
  post.style.transform = 'translateY(20px)';
  post.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  commObserver.observe(post);
});

// ============================================================
// Team cards stagger
// ============================================================
const teamCards = document.querySelectorAll('.team-card');
const teamObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = Array.from(teamCards).indexOf(entry.target);
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, idx * 80);
      teamObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

teamCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  teamObserver.observe(card);
});

// ============================================================
// Biz cards stagger
// ============================================================
const bizCards = document.querySelectorAll('.biz-card');
const bizObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = Array.from(bizCards).indexOf(entry.target);
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, idx * 100);
      bizObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

bizCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  bizObserver.observe(card);
});

// ============================================================
// Parallax hero bg text
// ============================================================
const heroBgText = document.querySelector('.hero-bg-text');
if (heroBgText) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    heroBgText.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.3}px))`;
  }, { passive: true });
}

// ============================================================
// Active nav link highlight on scroll
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - nav.offsetHeight - 60;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--white)';
    }
  });
}, { passive: true });

// ============================================================
// Table row highlight
// ============================================================
document.querySelectorAll('.compare-table tbody tr').forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.querySelectorAll('td').forEach(td => {
      if (!td.classList.contains('dway-col')) {
        td.style.background = 'rgba(255,255,255,0.025)';
      }
    });
  });
  row.addEventListener('mouseleave', () => {
    row.querySelectorAll('td').forEach(td => {
      td.style.background = '';
    });
  });
});

console.log('🚀 D-Way Website loaded. İntizam bir seçimdir.');
