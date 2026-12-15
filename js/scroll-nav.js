(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  let scheduled = false;

  function updateVisibility() {
    const currentScrollY = window.scrollY;
    const movement = currentScrollY - lastScrollY;

    if (currentScrollY <= 16 || movement < -4) {
      header.classList.remove('is-scroll-hidden');
    } else if (movement > 4 && currentScrollY > 120) {
      header.classList.add('is-scroll-hidden');
    }

    lastScrollY = currentScrollY;
    scheduled = false;
  }

  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateVisibility);
  }, { passive: true });

  header.addEventListener('focusin', () => {
    header.classList.remove('is-scroll-hidden');
  });
})();
