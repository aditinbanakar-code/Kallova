// KALLOVA — shared interactions
document.addEventListener('DOMContentLoaded', () => {

  /* scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* toast + cart count */
  const toast = document.getElementById('toast');
  let cartCount = parseInt(localStorage.getItem('kallova_cart_count') || '0', 10);
  const bagCountEls = document.querySelectorAll('[data-bag-count]');
  const paintCount = () => bagCountEls.forEach(el => el.textContent = cartCount);
  paintCount();

  function showToast(msg){
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__kallovaToastTimer);
    window.__kallovaToastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-add-to-bag]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cartCount += 1;
      localStorage.setItem('kallova_cart_count', cartCount);
      paintCount();
      const name = btn.getAttribute('data-add-to-bag') || 'Item';
      showToast(`${name} added to bag`);
    });
  });

  /* shade swatches */
  document.querySelectorAll('.swatch-group').forEach(group => {
    const swatches = group.querySelectorAll('.swatch');
    const label = document.querySelector(group.getAttribute('data-label-target') || '');
    swatches.forEach(s => {
      s.addEventListener('click', () => {
        swatches.forEach(x => x.classList.remove('active'));
        s.classList.add('active');
        if(label) label.textContent = s.getAttribute('data-shade-name');
        const stage = document.querySelector('[data-bottle-tint]');
        if(stage) stage.style.filter = `hue-rotate(${s.getAttribute('data-hue') || 0}deg)`;
      });
    });
  });

  /* accordion */
  document.querySelectorAll('.accordion-head').forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.accordion-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  /* mobile nav */
  const burger = document.querySelector('.nav__burger');
  const links = document.querySelector('.nav__links');
  if(burger){
    burger.addEventListener('click', () => links.classList.toggle('nav__links--open'));
  }

  /* cart page: remove line item */
  document.querySelectorAll('[data-remove-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.cart-row');
      row.style.transition = 'opacity .3s ease, transform .3s ease';
      row.style.opacity = '0';
      row.style.transform = 'translateX(20px)';
      setTimeout(() => row.remove(), 300);
    });
  });
});
