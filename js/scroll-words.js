(() => {
  const words = Array.from(document.querySelectorAll('.travel-motion-word'));
  if (words.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let previousY = window.scrollY;
  let previousTime = performance.now();
  let frameRequested = false;
  let motion = 0;
  let direction = 1;

  function updateWords() {
    const positions = [
      [-17, -5],
      [13, -2],
      [-9, 5]
    ];
    words.forEach((word, index) => {
      const [x, y] = positions[index] || [10, -3];
      word.style.setProperty('--word-x', `${x * motion * direction}px`);
      word.style.setProperty('--word-y', `${y * motion}px`);
    });
    frameRequested = false;
  }

  window.addEventListener('scroll', () => {
    const now = performance.now();
    const currentY = window.scrollY;
    const elapsed = Math.max(now - previousTime, 1);
    const delta = currentY - previousY;
    direction = delta < 0 ? -1 : 1;
    motion = Math.min(Math.abs(delta) / elapsed / 1.4, 1);
    previousY = currentY;
    previousTime = now;
    if (!frameRequested) {
      frameRequested = true;
      requestAnimationFrame(updateWords);
    }
  }, { passive: true });
})();
