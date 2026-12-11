const namespace = 'portfolio-intro';
const origin = 'https://cal.com';
const embedScript = 'https://app.cal.com/embed/embed.js';

async function loadBookingPopup() {
  const { default: embed } = await import('@calcom/embed-snippet');
  const cal = embed();
  cal('init', namespace, { origin });

  if (!cal.ns[namespace]?.instance) {
    const script = document.querySelector<HTMLScriptElement>(`script[src="${embedScript}"]`);
    if (!script) throw new Error('Cal.com embed script is unavailable');

    await new Promise<void>((resolve, reject) => {
      const listeners = new AbortController();
      const timeout = window.setTimeout(() => {
        listeners.abort();
        reject(new Error('Cal.com embed timed out'));
      }, 4500);

      script.addEventListener('load', () => {
        window.clearTimeout(timeout);
        listeners.abort();
        resolve();
      }, { signal: listeners.signal });
      script.addEventListener('error', () => {
        window.clearTimeout(timeout);
        listeners.abort();
        reject(new Error('Cal.com embed could not load'));
      }, { signal: listeners.signal });
    });
  }

  return window.Cal.ns[namespace];
}

export function initializeBookingButton(link: HTMLAnchorElement) {
  const url = new URL(link.href);
  if (url.origin !== origin || url.pathname.split('/').filter(Boolean).length !== 2) return;

  const calLink = url.pathname.slice(1);
  let popup: ReturnType<typeof loadBookingPopup> | undefined;
  let loading = false;

  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', async (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (loading) return;

    loading = true;
    link.setAttribute('aria-busy', 'true');
    try {
      popup ??= loadBookingPopup().then((booking) => {
        booking('on', { action: 'linkFailed', callback: () => window.location.assign(link.href) });
        return booking;
      });
      const booking = await popup;
      const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      booking('ui', { theme });
      booking('modal', { calLink, config: { layout: 'month_view', theme } });
    } catch {
      window.location.assign(link.href);
    } finally {
      loading = false;
      link.removeAttribute('aria-busy');
    }
  });
}
