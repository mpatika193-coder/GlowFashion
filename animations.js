document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('is-visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.product-card, .card, .hero-content').forEach((el, i) => {
    el.classList.add('reveal');
    el.dataset.delay = (i % 3) + 1;
    observer.observe(el);
  });
  document.querySelectorAll('.like-btn, [class*="wishlist"], [class*="favorite"]').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('is-liked'));
  });
  document.querySelectorAll('.add-to-cart, [class*="add-to-bag"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card, .card');
      const img = card?.querySelector('img');
      const cart = document.querySelector('.cart-icon, [class*="cart"], header a[href*="cart"]');
      if(!img || !cart) return;
      const r1 = img.getBoundingClientRect(), r2 = cart.getBoundingClientRect();
      const clone = img.cloneNode(); clone.className = 'fly-to-cart';
      Object.assign(clone.style, { left: r1.left+'px', top: r1.top+'px', width: r1.width+'px', height: r1.height+'px' });
      document.body.appendChild(clone);
      requestAnimationFrame(() => {
        clone.style.transform = `translate(${r2.left - r1.left}px, ${r2.top - r1.top - 60}px) scale(.15)`;
        clone.style.opacity = '0.4';
      });
      setTimeout(() => clone.remove(), 750);
      cart.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}], {duration:300, easing:'cubic-bezier(.34,1.56,.64,1)'});
    });
  });
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      const invalid = form.querySelector('input:invalid');
      if(invalid){
        e.preventDefault();
        invalid.classList.remove('shake'); void invalid.offsetWidth;
        invalid.classList.add('shake');
        invalid.focus();
      }
    });
  });
  document.querySelectorAll('.btn-checkout, [class*="checkout"], button[type="submit"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = '✓ Berhasil'; btn.classList.add('btn-success');
      for(let i=0;i<12;i++){
        const c = document.createElement('div'); c.className='confetti';
        c.style.left = (btn.getBoundingClientRect().left + Math.random()*100)+'px';
        c.style.top = btn.getBoundingClientRect().top+'px';
        c.style.background = ['#f59e0b','#ec4899','#10b981','#3b82f6'][i%4];
        document.body.appendChild(c); setTimeout(()=>c.remove(), 900);
      }
      setTimeout(()=>{ btn.textContent = original; btn.classList.remove('btn-success'); }, 2000);
    });
  });
  // FIX KATALOG - cari semua gambar & kartu apapun namanya
document.querySelectorAll('img').forEach((img, i) => {
  img.classList.add('reveal-fix');
  img.style.transitionDelay = (i % 3) * 80 + 'ms';
  const obs = new IntersectionObserver((e) => {
    e.forEach(en => { if(en.isIntersecting) en.target.classList.add('is-visible'); });
  }, { threshold: 0.1 });
  obs.observe(img);
});
  document.querySelectorAll('.hamburger, .menu-toggle').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('is-open'));
  });
});
