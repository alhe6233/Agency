// ===== NOVA Studio – Main JS =====

document.addEventListener('DOMContentLoaded', () => {

  // === ACCORDION SERVICES ===
  document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.service-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.service-body')?.style && (i.querySelector('.service-body').style.maxHeight = '0');
      });
      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        const body = item.querySelector('.service-body');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // === SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // === NAV ACTIVE ON SCROLL ===
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current ||
        a.getAttribute('href') === current + '.html');
    });
  }, { passive: true });

});
