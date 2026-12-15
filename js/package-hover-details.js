(() => {
  const cards = Array.from(document.querySelectorAll('[data-package-card]'));

  function setOpen(card, open) {
    const details = card.querySelector('.package-details');
    const toggle = card.querySelector('.package-details-toggle');
    if (!details || !toggle) return;
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide trip plan' : 'View trip plan';
  }

  cards.forEach(card => {
    const details = card.querySelector('.package-details');
    const toggle = card.querySelector('.package-details-toggle');
    if (!details || !toggle) return;

    toggle.addEventListener('click', () => {
      const shouldOpen = details.hidden;
      cards.forEach(otherCard => {
        if (otherCard !== card) setOpen(otherCard, false);
      });
      setOpen(card, shouldOpen);
    });
  });

  document.addEventListener('click', event => {
    if (event.target.closest('[data-package-card]')) return;
    cards.forEach(card => setOpen(card, false));
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openCard = cards.find(card => !card.querySelector('.package-details')?.hidden);
    if (!openCard) return;
    setOpen(openCard, false);
    openCard.querySelector('.package-details-toggle')?.focus();
  });
})();
