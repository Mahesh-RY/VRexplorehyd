(() => {
  const input = document.querySelector('#package-search-input');
  const clearButton = document.querySelector('.package-search-clear');
  const status = document.querySelector('#package-search-status');
  const emptyState = document.querySelector('#package-search-empty');
  const form = document.querySelector('.package-search-field');
  const cards = Array.from(document.querySelectorAll('[data-package-card]'));
  const sections = Array.from(document.querySelectorAll('[data-package-section]'));
  const stopWords = new Set(['a', 'an', 'the', 'do', 'does', 'is', 'are', 'we', 'you', 'have', 'has', 'offer', 'offering', 'provide', 'provides', 'provided', 'providing', 'for', 'to', 'in', 'of', 'our', 'any', 'tour', 'tours', 'plan', 'plans', 'trip', 'trips', 'package', 'packages', 'available', 'availability', 'listed', 'shown', 'currently', 'there', 'what', 'about', 'destination', 'with', 'please', 'me', 'can', 'if']);
  if (!input || !status || !emptyState || !form || cards.length === 0) return;

  function updateResults() {
    const rawQuery = input.value.trim();
    const query = rawQuery.toLocaleLowerCase();
    const terms = query.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(term => term && !stopWords.has(term));
    const hasDestinationTerms = terms.length > 0;
    let matchCount = 0;

    cards.forEach(card => {
      const cardText = card.textContent.toLocaleLowerCase();
      const matches = !hasDestinationTerms || terms.every(term => cardText.includes(term));
      card.hidden = !matches;
      if (matches) matchCount += 1;

      if (!matches) {
        const details = card.querySelector('.package-details');
        const toggle = card.querySelector('.package-details-toggle');
        if (details) details.hidden = true;
        if (toggle) {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.textContent = 'View trip plan';
        }
      }
    });

    sections.forEach(section => {
      section.hidden = hasDestinationTerms && !section.querySelector('[data-package-card]:not([hidden])');
    });

    clearButton.hidden = !query;
    emptyState.hidden = !hasDestinationTerms || matchCount > 0;
    if (!query) {
      status.textContent = 'Search our available domestic and international tour plans.';
    } else if (!hasDestinationTerms) {
      status.textContent = 'Enter a destination or country to check for a tour plan.';
    } else if (matchCount > 0) {
      status.textContent = `We have ${matchCount} tour plan${matchCount === 1 ? '' : 's'} matching "${rawQuery}".`;
    } else {
      status.textContent = `No listed tour plan matches "${rawQuery}".`;
    }
  }

  input.addEventListener('input', updateResults);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateResults();
    const firstMatch = cards.find(card => !card.hidden);
    (firstMatch || emptyState).scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelectorAll('[data-package-search-suggestion]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.packageSearchSuggestion;
      updateResults();
      input.focus();
    });
  });
  clearButton.addEventListener('click', () => {
    input.value = '';
    updateResults();
    input.focus();
  });

  const submittedQuery = new URLSearchParams(window.location.search).get('search');
  if (submittedQuery) {
    input.value = submittedQuery;
    updateResults();
    window.requestAnimationFrame(() => {
      const firstMatch = cards.find(card => !card.hidden);
      (firstMatch || emptyState).scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
