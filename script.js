(function () {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();
  setupNav();
  setupMenu();
  setupReveal();
  setupParticles();

  /* ---------- Cabecera: se oculta al bajar y vuelve al subir ---------- */
  function setupNav() {
    const nav = document.getElementById('nav');
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 40);
      const menuOpen = document.documentElement.classList.contains('menu-open');
      const goingDown = y > lastY;
      nav.classList.toggle('is-hidden', !menuOpen && goingDown && y > 160);
      lastY = y;
    };
    window.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
    update();
  }

  /* ---------- Menú móvil ---------- */
  function setupMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('menu');

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Cerrar' : 'Menú';
      document.documentElement.classList.toggle('menu-open', open);
      menu.hidden = !open;
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 1041px)').addEventListener('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- Fade-in suave y corto (400 ms, ver styles.css) ---------- */
  function setupReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Partículas: solo en las secciones oscuras (portada, oscuras y pie) ---------- */
  function setupParticles() {
    const field = window.KField;
    const canvas = document.getElementById('field');
    const zones = document.querySelectorAll('.hero, .sec:not(.sec-light), .footer');
    if (!field || !field.state || !canvas || !('IntersectionObserver' in window)) return;
    const visibleZones = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visibleZones.add(e.target) : visibleZones.delete(e.target)));
      const on = visibleZones.size > 0;
      field.state.visible = on;
      canvas.style.visibility = on ? 'visible' : 'hidden';
    }, { threshold: 0 });
    zones.forEach((z) => io.observe(z));
  }

})();
