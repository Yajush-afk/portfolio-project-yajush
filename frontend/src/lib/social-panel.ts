export function initializeSocialPanel(panel: HTMLElement) {
  const github = panel.querySelector<HTMLElement>('[data-github-contributions]');
  const githubCount = github?.querySelector<HTMLElement>('[data-github-count]');
  const activityCount = document.getElementById('activity-total')?.textContent?.trim().match(/^([\d,]+) contributions?$/u)?.[1];
  if (github && githubCount && activityCount) {
    githubCount.textContent = activityCount;
    github.setAttribute('data-github-count-ready', '');
    github.setAttribute('aria-describedby', 'activity-total');
  }

  const menu = panel.querySelector<HTMLDetailsElement>('[data-email-menu]');
  const row = menu?.closest('nav');
  const summary = menu?.querySelector('summary');
  const options = menu?.querySelector<HTMLElement>('[data-email-options]');
  const copy = menu?.querySelector<HTMLButtonElement>('[data-copy-email]');
  const label = summary?.querySelector<HTMLElement>('[data-email-label]');
  const status = panel.querySelector<HTMLElement>('[data-email-status]');
  const copyLabel = copy?.querySelector<HTMLElement>('.mail-action-label');

  if (menu && summary && options && copy && label && status && copyLabel) {
    let resetLabel: number | undefined;

    const fitMenu = () => {
      if (!menu.open) return;
      const anchor = summary.getBoundingClientRect();
      const rowBounds = row?.getBoundingClientRect();
      if (rowBounds && (anchor.right <= rowBounds.left || anchor.left >= rowBounds.right)) {
        menu.open = false;
        return;
      }
      const inset = 8;
      const gap = 6;
      const left = Math.max(inset, Math.min(anchor.left, document.documentElement.clientWidth - options.offsetWidth - inset));
      const below = anchor.bottom + gap;
      const above = anchor.top - gap - options.offsetHeight;
      const top = below + options.offsetHeight > window.innerHeight - inset && above >= inset ? above : below;
      options.style.setProperty('--menu-left', `${left}px`);
      options.style.setProperty('--menu-top', `${top}px`);
      options.setAttribute('data-positioned', '');
    };

    const closeMenu = (returnFocus: boolean) => {
      menu.open = false;
      if (returnFocus) summary.focus();
    };

    menu.addEventListener('toggle', fitMenu);
    window.addEventListener('resize', fitMenu);
    window.addEventListener('scroll', fitMenu, { capture: true, passive: true });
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
      fitMenu();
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
        copyLabel.textContent = 'Copy';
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
          copyLabel.textContent = 'Couldn’t copy';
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
