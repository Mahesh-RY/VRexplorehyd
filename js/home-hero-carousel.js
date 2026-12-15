(() => {
  const track = document.querySelector('.hero-home-track');
  if (!track) return;

  const slides = Array.from(track.children);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (slides.length < 2 || reduceMotion.matches) return;

  track.append(slides[0].cloneNode(true));
  let index = 0;
  let timer;

  function advanceSlide() {
    index += 1;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
  }

  function startCarousel() {
    if (!timer) timer = window.setInterval(advanceSlide, 3000);
  }

  function stopCarousel() {
    window.clearInterval(timer);
    timer = undefined;
  }

  track.addEventListener('transitionend', event => {
    if (event.target !== track || event.propertyName !== 'transform' || index !== slides.length) return;
    track.style.transition = 'none';
    track.style.transform = 'translate3d(0, 0, 0)';
    index = 0;
    track.getBoundingClientRect();
    window.requestAnimationFrame(() => track.style.removeProperty('transition'));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCarousel();
    else startCarousel();
  });

  startCarousel();
})();
