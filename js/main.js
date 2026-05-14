(() => {
  const burger = document.querySelector('[data-burger]');
  const nav = document.querySelector('[data-nav]');

  if (burger && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = nav.classList.contains('is-open');
      setOpen(!isOpen);
    });

    // Close menu on link click (mobile UX)
    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      setOpen(false);
    });

    // Close on Escape
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });

    // Close when switching to desktop breakpoint
    const mq = window.matchMedia('(min-width: 901px)');
    mq.addEventListener?.('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  // Highlight active nav link on scroll
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const onScroll = () => {
    let current = sections[0]?.id || '';
    for (const s of sections) {
      if (window.scrollY >= s.offsetTop - 140) current = s.id;
    }
    navLinks.forEach(a => {
      const active = a.getAttribute('href') === '#' + current;
      a.toggleAttribute('aria-current', active);
      if (active) a.setAttribute('aria-current', 'page');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Accordion for <details class="details"> (open only one at a time)
  const accordions = Array.from(document.querySelectorAll('details.details'));
  accordions.forEach((d) => {
    d.addEventListener('toggle', () => {
      if (!d.open) return;
      accordions.forEach((other) => {
        if (other !== d) other.open = false;
      });
    });
  });
})();

