(() => {
  const isMobileMenu = () => window.matchMedia('(max-width: 991px)').matches;
  const closeOpenMenus = () => {
    document.querySelectorAll('.nav-item-dropdown.is-open').forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
    });
  };

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const trigger = target?.closest('.nav-item-dropdown > .nav-dropdown-toggle');

    if (trigger && isMobileMenu()) {
      // Some pages already have an inline handler; let that handler own the click.
      if (event.defaultPrevented) return;
      event.preventDefault();
      const item = trigger.closest('.nav-item-dropdown');
      const open = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
      return;
    }

    if (isMobileMenu() && !target?.closest('.nav-item-dropdown')) closeOpenMenus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isMobileMenu()) return;
    closeOpenMenus();
    document.querySelector('.nav-dropdown-toggle')?.focus();
  });
})();
