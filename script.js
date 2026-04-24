/* ============================================================
   DINOX — SCRIPT.JS
   ============================================================ */

/* ── BARRA DE PROGRESSO ─────────────────────────────────────── */
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight > 0) {
    progressBar.style.width = ((scrollTop / docHeight) * 100) + '%';
  }
}, { passive: true });

/* ── PARTÍCULAS HERO ────────────────────────────────────────── */
(function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const colors = [
    'rgba(107,26,42,.25)',
    'rgba(155,43,61,.20)',
    'rgba(192,196,204,.15)',
    'rgba(184,48,72,.18)',
    'rgba(255,255,255,.08)',
  ];
  for (let i = 0; i < 20; i++) {
    const p    = document.createElement('div');
    const size = Math.random() * 5 + 2;
    p.className = 'hero-particle';
    p.style.cssText = [
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      `background:${colors[Math.floor(Math.random() * colors.length)]}`,
      `animation-delay:${(Math.random() * 12).toFixed(2)}s`,
      `animation-duration:${(Math.random() * 10 + 9).toFixed(2)}s`,
    ].join(';');
    container.appendChild(p);
  }
})();

/* ── HEADER SCROLL ──────────────────────────────────────────── */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MENU MOBILE ────────────────────────────────────────────── */
const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');
const navClose   = document.getElementById('navClose');

function openMenu() {
  navMenu.classList.add('open');
  navOverlay.style.display = 'block';
  requestAnimationFrame(() => navOverlay.classList.add('active'));
  menuToggle.classList.add('active');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navMenu.classList.remove('open');
  navOverlay.classList.remove('active');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setTimeout(() => { navOverlay.style.display = ''; }, 320);
}

menuToggle.addEventListener('click', () =>
  navMenu.classList.contains('open') ? closeMenu() : openMenu()
);
navClose.addEventListener('click', closeMenu);
navOverlay.addEventListener('click', closeMenu);
navMenu.querySelectorAll('.nav-link, .nav-wpp-mob').forEach(l =>
  l.addEventListener('click', closeMenu)
);

/* ── SCROLL REVEAL ──────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

revealEls.forEach(el => observer.observe(el));

/* ── SMOOTH SCROLL ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const headerH   = document.getElementById('header').offsetHeight;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerH;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

/* ── NAV LINK ATIVO ─────────────────────────────────────────── */
const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('#desktopNav .nav-link');

function updateActiveNav() {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const top    = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < bottom) {
      allNavLinks.forEach(l => l.classList.remove('active'));
      allNavLinks.forEach(l => {
        if (l.getAttribute('href') === `#${id}`) l.classList.add('active');
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ── CONTADOR ANIMADO NAS STATS ─────────────────────────────── */
(function animateCounters() {
  const stats = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const raw   = el.textContent.trim();
      const match = raw.match(/^([^0-9]*)(\d+)([^0-9]*)$/);
      if (!match) return;
      const [, prefix, numStr, suffix] = match;
      const target  = parseInt(numStr, 10);
      const start   = target > 100 ? target - 20 : 0;
      let current   = start;
      const step    = Math.ceil((target - start) / 38);

      const tick = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = prefix + current + suffix;
        if (current >= target) clearInterval(tick);
      }, 28);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.7 });

  stats.forEach(s => counterObserver.observe(s));
})();

/* ── PRODUTO CARDS CLICÁVEIS ────────────────────────────────── */
document.querySelectorAll('.produto-card').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return; // deixa o link interno funcionar normalmente
    window.location.href = 'vitrine.html';
  });
});

/* ── LIGHTBOX DA GALERIA ────────────────────────────────────── */
(function initLightbox() {
  const items    = document.querySelectorAll('.gal-item');
  const overlay  = document.getElementById('lbOverlay');
  const lbImg    = document.getElementById('lbImg');
  const lbClose  = document.getElementById('lbClose');
  const lbPrev   = document.getElementById('lbPrev');
  const lbNext   = document.getElementById('lbNext');
  const lbCounter = document.getElementById('lbCounter');
  if (!overlay) return;

  const imgs = Array.from(items).map(el => ({
    src: el.querySelector('.gal-img').src,
    alt: el.querySelector('.gal-img').alt,
  }));
  let current = 0;

  function show(index) {
    current = (index + imgs.length) % imgs.length;
    lbImg.src = imgs[current].src;
    lbImg.alt = imgs[current].alt;
    lbCounter.textContent = `${current + 1} / ${imgs.length}`;
  }

  function open(index) {
    show(index);
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));
  lbClose.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  lbPrev.addEventListener('click', e => { e.stopPropagation(); show(current - 1); });
  lbNext.addEventListener('click', e => { e.stopPropagation(); show(current + 1); });

  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();

/* ── RIPPLE NOS BOTÕES ──────────────────────────────────────── */
(function addRipple() {
  document.querySelectorAll('.btn-primary, .btn-outline, .btn-wpp-grande').forEach(btn => {
    btn.addEventListener('click', e => {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText =
        `width:${size}px;height:${size}px;` +
        `left:${e.clientX - rect.left - size / 2}px;` +
        `top:${e.clientY - rect.top  - size / 2}px;`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
})();

/* ═══════════════════════════════════════════════════════════════
   EFEITOS EXTRAS
   ═══════════════════════════════════════════════════════════════ */

/* ── CURSOR PERSONALIZADO ────────────────────────────────────── */
(function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mx = -200, my = -200, rx = -200, ry = -200, visible = false;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    if (!visible) {
      visible = true;
      dot.style.opacity  = '1';
      ring.style.opacity = '.65';
    }
  }, { passive: true });

  (function rafLoop() {
    rx += (mx - rx) * .14;
    ry += (my - ry) * .14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(rafLoop);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('is-hovering'); ring.classList.add('is-hovering'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('is-hovering'); ring.classList.remove('is-hovering'); });
  });
})();

/* ── STAGGER NAS GRIDS ───────────────────────────────────────── */
document.querySelectorAll('.solucoes-grid, .produtos-grid, .depo-grid, .gal-grid')
  .forEach(grid => {
    Array.from(grid.children).forEach((child, i) => {
      child.classList.add('stagger-' + Math.min(i + 1, 12));
    });
  });

/* ── SPOTLIGHT NOS CARDS ─────────────────────────────────────── */
document.querySelectorAll('.solucao-card, .depo-card, .valor-card').forEach(card => {
  const spot = document.createElement('div');
  spot.className = 'card-spotlight';
  card.prepend(spot);

  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    spot.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,.09) 0%, transparent 55%)`;
    spot.style.opacity = '1';
  }, { passive: true });

  card.addEventListener('mouseleave', () => { spot.style.opacity = '0'; });
});

/* ── TYPEWRITER HERO SLOGAN ──────────────────────────────────── */
(function typewriter() {
  const el = document.querySelector('.hero-slogan');
  if (!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  el.appendChild(cursor);

  let i = 0;
  setTimeout(() => {
    const tick = setInterval(() => {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
      } else {
        clearInterval(tick);
        setTimeout(() => cursor.remove(), 3500);
      }
    }, 55);
  }, 900);
})();
