// First-party, cookie-free step counter for subscribe.html and checkout.html.
// No third-party script runs on the payment pages: this file sends Google Analytics
// only a fixed step name and the bare page path. It never sends the email, sign-in
// code or token, Paddle transaction ID, query string, referrer or any form value,
// and it writes no cookies or storage. A new random ID per page load lets steps on
// the same page be counted as one visit; visits are not linked to each other.

const MEASUREMENT_ID = 'G-0YGGZ2QMNN';
const ENDPOINT = 'https://www.google-analytics.com/g/collect';
const HOST = 'www.autoeverythingflow.com';
const PAGES = {
  subscribe: { path: '/subscribe.html', title: 'Subscribe to Pro' },
  checkout: { path: '/checkout.html', title: 'Checkout' },
};
const STEPS = new Set(['sign_in_done', 'checkout_open', 'payment_started', 'purchase_done']);

export function funnelHitURL(page, step, visit, count) {
  const info = PAGES[page];
  if (!info || (step !== 'page_view' && !STEPS.has(step))) return null;
  const params = new URLSearchParams({
    v: '2',
    tid: MEASUREMENT_ID,
    cid: visit.clientId,
    sid: String(visit.sessionId),
    sct: '1',
    seg: '1',
    _s: String(count),
    en: step,
    dl: `https://${HOST}${info.path}`,
    dt: info.title,
  });
  if (count === 1) {
    params.set('_ss', '1');
    params.set('_fv', '1');
  }
  return `${ENDPOINT}?${params}`;
}

function startFunnel() {
  const page = document.body?.dataset.billingPage;
  if (!PAGES[page] || window.location.hostname !== HOST || window.top !== window.self) return;
  const seconds = Math.floor(Date.now() / 1000);
  const random = crypto.getRandomValues(new Uint32Array(1))[0];
  const visit = { clientId: `${random}.${seconds}`, sessionId: seconds };
  const sent = new Set();
  let count = 0;

  function send(step) {
    if (sent.has(step)) return;
    const url = funnelHitURL(page, step, visit, count + 1);
    if (!url) return;
    sent.add(step);
    count += 1;
    try {
      fetch(url, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true,
        cache: 'no-store', referrerPolicy: 'no-referrer' }).catch(() => {});
    } catch {
      // Counting must never affect sign-in or payment.
    }
  }

  window.addEventListener('aef-funnel', event => send(event?.detail));
  send('page_view');
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  try { startFunnel(); } catch { /* never affect the page */ }
}
