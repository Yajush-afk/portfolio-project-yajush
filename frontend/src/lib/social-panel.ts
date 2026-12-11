export function initializeSocialPanel(panel: HTMLElement) {
  const github = panel.querySelector<HTMLElement>('[data-github-contributions]');
  const githubCount = github?.querySelector<HTMLElement>('[data-github-count]');
  const activityTotal = document.getElementById('activity-total')?.textContent?.trim();
  if (github && githubCount && activityTotal && /^[\d,]+ contributions?$/u.test(activityTotal)) {
    githubCount.textContent = activityTotal;
    github.setAttribute('data-github-count-ready', '');
    github.setAttribute('aria-describedby', 'activity-total');
  }

  const menu = panel.querySelector<HTMLDetailsElement>('[data-email-menu]');
  const summary = menu?.querySelector('summary');
  const options = menu?.querySelector<HTMLElement>('[data-email-options]');
  const copy = menu?.querySelector<HTMLButtonElement>('[data-copy-email]');
  const label = summary?.querySelector<HTMLElement>('[data-email-label]');
  const status = panel.querySelector<HTMLElement>('[data-email-status]');
  const copyTooltip = copy?.querySelector<HTMLElement>('.mail-tooltip');

  if (menu && summary && options && copy && label && status && copyTooltip) {
    let resetLabel: number | undefined;

    const fitMenu = () => {
      if (!menu.open) return;
      options.style.removeProperty('--menu-shift');
      const { left, right } = options.getBoundingClientRect();
      const inset = 8;
      const shift = left < inset ? inset - left : Math.min(0, window.innerWidth - inset - right);
      options.style.setProperty('--menu-shift', `${shift}px`);
    };

    const closeMenu = (returnFocus: boolean) => {
      menu.open = false;
      if (returnFocus) summary.focus();
    };

    menu.addEventListener('toggle', fitMenu);
    window.addEventListener('resize', fitMenu);
    document.addEventListener('pointerdown', (event) => {
      if (menu.open && event.target instanceof Node && !menu.contains(event.target)) closeMenu(false);
    });
    menu.addEventListener('focusout', (event) => {
      if (menu.open && event.relatedTarget instanceof Node && !menu.contains(event.relatedTarget)) closeMenu(false);
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      menu.open = true;
      const choices = Array.from(options.querySelectorAll<HTMLElement>('a, button:not([hidden])'));
      const selected = choices.findIndex((choice) => choice === document.activeElement);
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const next = selected < 0 ? (direction > 0 ? 0 : choices.length - 1) : (selected + direction + choices.length) % choices.length;
      choices[next]?.focus();
    });
    options.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) {
        closeMenu(options.contains(document.activeElement));
      }
    });

    if (navigator.clipboard) {
      copy.hidden = false;
      copy.addEventListener('click', async () => {
        copyTooltip.textContent = 'Copy email address';
        try {
          await navigator.clipboard.writeText(copy.dataset.copyEmail ?? '');
          label.textContent = 'Copied';
          status.textContent = 'Email address copied.';
          closeMenu(true);
          window.clearTimeout(resetLabel);
          resetLabel = window.setTimeout(() => {
            label.textContent = 'Email';
            status.textContent = '';
          }, 2200);
        } catch {
          copyTooltip.textContent = 'Couldn’t copy address';
          status.textContent = 'Could not copy the email address.';
        }
      });
    }
  }

  const trigger = panel.querySelector<HTMLAnchorElement>('[data-resume-trigger]');
  const dialog = panel.querySelector<HTMLDialogElement>('[data-resume-dialog]');
  const preview = dialog?.querySelector<HTMLIFrameElement>('[data-preview-url]');
  if (!trigger || !dialog || !preview) return;

  trigger.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!preview.hasAttribute('src')) preview.src = preview.dataset.previewUrl ?? trigger.href;
    dialog.showModal();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
