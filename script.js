// script.js — Hiệu ứng nhẹ: fade-in, scroll-to, highlight mục
document.addEventListener('DOMContentLoaded', () => {
    // Fade-in
    document.body.style.opacity = 0;
    document.body.style.transition = 'opacity 450ms ease';
    requestAnimationFrame(()=> document.body.style.opacity = 1);
  
    // Smooth scroll for TOC links
    document.querySelectorAll('.toc a').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  
    // Create scroll-to-top button
    const btn = document.createElement('button');
    btn.id = 'scrollTopBtn';
    btn.innerHTML = '⬆';
    Object.assign(btn.style, {
      position: 'fixed',
      right: '20px',
      bottom: '24px',
      zIndex: 9999,
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      border: 'none',
      background: 'linear-gradient(180deg,#0f4c81,#3b2d6b)',
      color: '#fff',
      fontSize: '18px',
      boxShadow: '0 8px 20px rgba(15,76,129,0.18)',
      cursor: 'pointer',
      display: 'none'
    });
    document.body.appendChild(btn);
    btn.addEventListener('click', ()=> window.scrollTo({ top: 0, behavior: 'smooth' }));
  
    // Show/hide button by scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > 260) btn.style.display = 'block';
      else btn.style.display = 'none';
  
      // Highlight TOC by current section
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        const link = document.querySelector('.toc a[href="#' + sec.id + '"]');
        if (!link) return;
        if (rect.top <= 120 && rect.bottom >= 120) {
          link.style.background = '#0f4c81';
          link.style.color = '#fff';
        } else {
          link.style.background = '';
          link.style.color = '';
        }
      });
    });
  });
  