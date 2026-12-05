(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const checkoutUrl = window.STORE_CONFIG?.checkoutUrl?.trim() || '';
  document.querySelectorAll('.checkout-link').forEach(link => {
    if (checkoutUrl) {
      link.href = checkoutUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.addEventListener('click', () => {
        const note = document.querySelector('.checkout-note');
        if (note) note.textContent = 'Za chwilę przejdziesz do bezpiecznej strony zamówienia.';
      });
    } else {
      link.href = '#oferta';
      link.addEventListener('click', event => {
        event.preventDefault();
        const note = document.querySelector('.checkout-note');
        if (note) {
          note.textContent = 'Zakup demonstracyjny jest wyłączony. Sprzedawca musi najpierw wkleić adres koszyka w pliku config.js.';
          note.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  });

  document.querySelectorAll('.placeholder-link').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      alert('Ten dokument wymaga uzupełnienia przez sprzedawcę przed publikacją.');
    });
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add('visible'));
  }
})();
