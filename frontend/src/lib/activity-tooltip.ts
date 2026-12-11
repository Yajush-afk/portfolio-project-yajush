type Input = 'pointer' | 'tap' | 'keyboard';

const numberParts = /(\d(?:[\d,]*\d)?)/u;

function rollLabel(element: HTMLElement, label: string, previous: string, increasing: boolean, animate: boolean) {
  if (!animate) {
    element.textContent = label;
    return;
  }
  if (label === previous) return;

  const oldParts = previous.split(numberParts);
  const fragment = document.createDocumentFragment();
  const rolls: { incoming: HTMLSpanElement; outgoing: HTMLSpanElement }[] = [];

  label.split(numberParts).forEach((part, index) => {
    if (index % 2 === 0) {
      fragment.append(part);
      return;
    }

    const oldNumber = oldParts[index] ?? '';
    for (const [offset, digit] of Array.from(part).entries()) {
      const oldDigit = oldNumber.at(offset - part.length);
      if (digit === oldDigit || digit === ',') {
        fragment.append(digit);
        continue;
      }

      const slot = document.createElement('span');
      const incoming = document.createElement('span');
      const outgoing = document.createElement('span');
      slot.className = 'digit-slot';
      outgoing.className = 'digit-outgoing';
      incoming.textContent = digit;
      outgoing.textContent = oldDigit === ',' ? '' : oldDigit ?? '';
      slot.append(incoming, outgoing);
      fragment.append(slot);
      rolls.push({ incoming, outgoing });
    }
  });

  element.replaceChildren(fragment);
  const shift = increasing ? 100 : -100;
  const timing: KeyframeAnimationOptions = { duration: 145, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)', fill: 'forwards' };
  for (const { incoming, outgoing } of rolls) {
    incoming.animate([{ transform: `translateY(${shift}%)` }, { transform: 'translateY(0)' }], timing);
    outgoing.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-shift}%)` }], timing)
      .addEventListener('finish', () => outgoing.remove(), { once: true });
  }
}

export function initializeActivityTooltip(activity: HTMLElement) {
  const scroll = activity.querySelector<HTMLElement>('.calendar-scroll');
  const tooltip = activity.querySelector<HTMLElement>('[data-day-tooltip]');
  const count = tooltip?.querySelector<HTMLElement>('[data-tooltip-count]');
  const date = tooltip?.querySelector<HTMLElement>('[data-tooltip-date]');
  const announcement = activity.querySelector<HTMLElement>('[data-day-announcement]');
  const cells = Array.from(activity.querySelectorAll<HTMLElement>('[data-day-index]'));
  if (!scroll || !tooltip || !count || !date || !announcement || !cells.length) return;

  const allowsMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  scroll.setAttribute('aria-describedby', 'activity-total activity-period activity-keyboard-help');
  cells.forEach((cell) => cell.removeAttribute('title'));

  let active: HTMLElement | undefined;
  let input: Input | undefined;

  function hide() {
    active?.removeAttribute('data-active');
    active = undefined;
    input = undefined;
    tooltip?.removeAttribute('data-visible');
    tooltip?.removeAttribute('data-moving');
    if (announcement) announcement.textContent = '';
  }

  function position(cell: HTMLElement, animate: boolean) {
    if (!tooltip || !scroll) return;
    const rect = cell.getBoundingClientRect();
    const bounds = scroll.getBoundingClientRect();
    if (rect.right <= bounds.left || rect.left >= bounds.right || rect.bottom <= 0 || rect.top >= window.innerHeight) {
      hide();
      return;
    }

    const inset = 8;
    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const middle = rect.left + rect.width / 2;
    const left = Math.max(inset, Math.min(middle - width / 2, window.innerWidth - width - inset));
    const above = rect.top - height - inset;
    const top = above >= inset ? above : Math.min(rect.bottom + inset, window.innerHeight - height - inset);

    tooltip.toggleAttribute('data-moving', animate);
    tooltip.style.setProperty('--tooltip-x', `${left}px`);
    tooltip.style.setProperty('--tooltip-y', `${top}px`);
    tooltip.setAttribute('data-visible', '');
  }

  function show(cell: HTMLElement, source: Input) {
    if (!count || !date || !announcement) return;
    if (active === cell && source === input) return;
    const previous = active;
    const animate = previous !== undefined && input === source && allowsMotion.matches;
    const countLabel = cell.dataset.countLabel ?? '';
    const dateLabel = cell.dataset.dateLabel ?? '';

    previous?.removeAttribute('data-active');
    active = cell;
    input = source;
    rollLabel(count, countLabel, previous?.dataset.countLabel ?? '', Number(cell.dataset.count) > Number(previous?.dataset.count), animate);
    rollLabel(date, dateLabel, previous?.dataset.dateLabel ?? '', Number(cell.dataset.dayIndex) > Number(previous?.dataset.dayIndex), animate);
    cell.setAttribute('data-active', '');
    position(cell, animate);
    if (source === 'keyboard' && active === cell) {
      announcement.textContent = `${dateLabel}: ${countLabel}`;
    }
  }

  function findCell(target: EventTarget | null) {
    return target instanceof HTMLElement ? target.closest<HTMLElement>('[data-day-index]') : null;
  }

  scroll.addEventListener('pointerover', (event) => {
    const cell = findCell(event.target);
    if (cell && event.pointerType !== 'touch') show(cell, 'pointer');
  });
  scroll.addEventListener('pointerleave', () => {
    if (input === 'pointer') hide();
  });
  scroll.addEventListener('click', (event) => {
    if (event instanceof PointerEvent && event.pointerType === 'mouse') return;
    const cell = findCell(event.target);
    if (cell) show(cell, 'tap');
  });
  scroll.addEventListener('focus', () => {
    if (scroll.matches(':focus-visible')) show(cells[cells.length - 1], 'keyboard');
  });
  scroll.addEventListener('blur', () => {
    if (input === 'keyboard') hide();
  });

  scroll.addEventListener('keydown', (event) => {
    const current = active ?? cells[cells.length - 1];
    const index = Number(current.dataset.dayIndex);
    const weekday = Number(current.dataset.weekday);
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = index - 7; break;
      case 'ArrowRight': next = index + 7; break;
      case 'ArrowUp': next = weekday > 0 ? index - 1 : index; break;
      case 'ArrowDown': next = weekday < 6 ? index + 1 : index; break;
      default: return;
    }
    event.preventDefault();
    const cell = cells[next] ?? current;
    cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    show(cell, 'keyboard');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide();
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Node && !scroll.contains(event.target)) hide();
  });

  function onViewportChange() {
    if (!active) return;
    if (input === 'keyboard') position(active, false);
    else hide();
  }

  window.addEventListener('scroll', onViewportChange, { capture: true, passive: true });
  window.addEventListener('resize', onViewportChange);
}
