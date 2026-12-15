(() => {
  const assistantPortrait = 'assets/images/assistant/MahiAI.png';
  const widget = document.createElement('div');
  widget.className = 'site-assistant';
  widget.innerHTML = `
    <button class="assistant-launcher" type="button" aria-expanded="false" aria-controls="assistant-panel" aria-label="Open Mahi AI travel assistant"><img class="assistant-launcher-portrait" src="${assistantPortrait}" alt=""><span class="assistant-launcher-label">Mahi AI</span></button>
    <section class="assistant-panel" id="assistant-panel" aria-label="Mahi AI website assistant" hidden>
      <header class="assistant-header"><span class="assistant-avatar"><img src="${assistantPortrait}" alt=""></span><div><strong>Mahi AI</strong><small>Your friendly travel helper</small></div><button class="assistant-close" type="button" aria-label="Close assistant">&#215;</button></header>
      <div class="assistant-messages" aria-live="polite" aria-relevant="additions text"><p class="assistant-message assistant-reply">Hi, explorer! Ask me about destinations, packages, services, or planning. I can point you around the site &mdash; packing your bags is still on you!</p></div>
      <div class="assistant-suggestions"><button type="button">Show me destinations</button><button type="button">How can I contact you?</button></div>
      <form class="assistant-form"><label class="visually-hidden" for="assistant-question">Ask Mahi AI a question about VR Explore</label><input id="assistant-question" name="question" type="text" placeholder="Ask Mahi AI..." autocomplete="off" required><button type="submit" aria-label="Send question">&#10148;</button></form>
      <p class="assistant-note">Website information only &middot; Please confirm details with our team.</p>
    </section>`;
  document.body.append(widget);

  const launcher = widget.querySelector('.assistant-launcher');
  const panel = widget.querySelector('.assistant-panel');
  const closeButton = widget.querySelector('.assistant-close');
  const form = widget.querySelector('.assistant-form');
  const input = widget.querySelector('#assistant-question');
  const messages = widget.querySelector('.assistant-messages');

  const answers = [
    { match: /\b(hello|hi|hey|good morning|good evening)\b/i, reply: 'Hello! Ask me about VR Explore destinations, packages, travel services, the booking process, or contact details.' },
    { match: /\b(price|pricing|cost|budget|rate|how much|quote|quotation)\b/i, reply: 'Package prices shown on the website are indicative planning ranges, not live or guaranteed quotes. The final amount depends on dates, travellers, availability, and selected options. Use Plan Your Trip to request a current quotation.' },
    { match: /\b(destination|destinations|where|places|india|kashmir|kerala|goa|manali|andaman|rajasthan|meghalaya|sikkim|international|europe|asia)\b/i, reply: 'The Destinations page lists sample places including Kashmir, Kerala, Goa, Manali, Andaman, Rajasthan, Meghalaya, and Sikkim, along with international destination ideas. Tell us your dates and preferences through Plan Your Trip for suggestions.' },
    { match: /\b(service|services|flight|flights|hotel|hotels|visa|passport|transfer|sightseeing)\b/i, reply: 'VR Explore lists flight bookings, hotel reservations, visa and passport assistance, customized itineraries, sightseeing, and transfers. Visa approval and passport issuance are decided by the relevant authorities.' },
    { match: /\b(book|booking|process|confirm|confirmation|enquiry|enquire|inquiry)\b/i, reply: 'The booking process is: share your trip requirements, review the trip plan, check the quotation and terms, then confirm after supplier availability is verified. You can send your requirements on the Plan Your Trip page.' },
    { match: /\b(contact|phone|call|whatsapp|email|address|location|office|hyderabad)\b/i, reply: 'You can call or WhatsApp VR Explore at +91 7396015978. The Contact page lists the office in Kapra / Dammaiguda, Hyderabad, Telangana, and has a form that prepares your enquiry in WhatsApp.' },
    { match: /\b(cancel|cancellation|refund|change|amend)\b/i, reply: 'Cancellation, amendment, and refund terms depend on the suppliers and the final quotation. Please review the written conditions for your specific booking before confirming.' },
    { match: /\b(plan|planning|custom|customized|itinerary|trip|travel|holiday|package|packages|tour|tours)\b/i, reply: 'You can browse sample tours on the Packages page or submit your destination, dates, traveller count, and budget on Plan Your Trip. The team can then discuss a suitable trip plan and current quotation.' }
  ];

  function addMessage(text, kind) {
    const message = document.createElement('p');
    message.className = `assistant-message assistant-${kind}`;
    message.textContent = text;
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function getReply(question) {
    const answer = answers.find(item => item.match.test(question));
    return answer ? answer.reply : 'I can only help with information on the VR Explore website, such as destinations, packages, services, booking steps, and contact details. For anything else, please contact the team at +91 7396015978.';
  }

  function openAssistant() {
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    input.focus();
  }

  function closeAssistant() {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }

  launcher.addEventListener('click', () => panel.hidden ? openAssistant() : closeAssistant());
  closeButton.addEventListener('click', closeAssistant);
  widget.querySelectorAll('.assistant-suggestions button').forEach(button => {
    button.addEventListener('click', () => {
      const question = button.textContent;
      addMessage(question, 'question');
      addMessage(getReply(question), 'reply');
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addMessage(question, 'question');
    addMessage(getReply(question), 'reply');
    input.value = '';
    input.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) closeAssistant();
  });
})();
