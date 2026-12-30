// OAuth consent page for the Auto Everything Flow AI connection (Supabase OAuth 2.1 server).
// Supabase sends the user here with ?authorization_id=...; we sign the user in with an email code,
// show which AI app is asking, and approve or deny. Tokens live only in page memory.

const PRODUCTION_SUPABASE_URL = 'https://kjgskmhpqqrsejxhbofn.supabase.co';
const CANONICAL_PAGE = 'https://www.autoeverythingflow.com/oauth-consent.html';

// AI apps we expect. Anything else can still be denied, never approved.
const ALLOWED_HTTPS_HOSTS = Object.freeze({
  'claude.ai': 'Claude', 'claude.com': 'Claude',
  'chatgpt.com': 'ChatGPT', 'chat.openai.com': 'ChatGPT',
  'gemini.google.com': 'Gemini',
  // One address for the Antigravity app, IDE and command line, one for its remote agents.
  'antigravity.google': 'Google Antigravity', 'antigravity.google.com': 'Google Antigravity',
});
const LOOPBACK_HOSTS = Object.freeze(['localhost', '127.0.0.1', '[::1]']);

export function parseAuthorizationId(href) {
  let url;
  try { url = new URL(href); } catch { return null; }
  if (`${url.origin}${url.pathname}` !== CANONICAL_PAGE) return null;
  const keys = [...url.searchParams.keys()];
  if (keys.length !== 1 || keys[0] !== 'authorization_id') return null;
  const id = url.searchParams.get('authorization_id');
  return /^[A-Za-z0-9_-]{8,128}$/.test(id || '') ? id : null;
}

// Returns the app label for an allowed redirect URI, or null.
export function allowedRedirect(uri) {
  let url;
  try { url = new URL(uri); } catch { return null; }
  if (url.username || url.password || url.hash) return null;
  if (url.protocol === 'https:' && Object.hasOwn(ALLOWED_HTTPS_HOSTS, url.hostname) && url.port === '') {
    return ALLOWED_HTTPS_HOSTS[url.hostname];
  }
  if (url.protocol === 'http:' && LOOPBACK_HOSTS.includes(url.hostname)) return 'A desktop app on this computer';
  return null;
}

// The final redirect must go back to the exact registered redirect URI (plus code/state query).
export function safeRedirectUrl(redirectUrl, redirectUri) {
  let target, registered;
  try { target = new URL(redirectUrl); registered = new URL(redirectUri); } catch { return null; }
  if (!allowedRedirect(redirectUri)) return null;
  if (target.origin !== registered.origin || target.pathname !== registered.pathname || target.username || target.password) return null;
  return target.href;
}

// When Supabase answers "already approved" it only gives redirect_url; it must still be an allowed app.
export function safeStandaloneRedirect(redirectUrl) {
  let target;
  try { target = new URL(redirectUrl); } catch { return null; }
  const base = `${target.origin}${target.pathname}`;
  return allowedRedirect(base) ? target.href : null;
}

function isPublicSupabaseKey(key) {
  if (typeof key !== 'string') return false;
  if (/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key)) return true;
  try {
    const parts = key.split('.');
    if (parts.length !== 3) return false;
    return JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'anon';
  } catch { return false; }
}

export async function startConsent(env = globalThis) {
  const doc = env.document;
  const $ = id => doc.getElementById(id);
  const forms = { email: $('email-form'), setup: $('setup-form'), code: $('code-form'), consent: $('consent-form') };
  const status = $('consent-status');
  const title = $('consent-title');
  const emailInput = $('email');
  const codeInput = $('code');
  const appName = $('app-name');
  const appHost = $('app-host');
  const accountEmail = $('account-email');
  const approveButton = $('approve');
  const denyButton = $('deny');
  const unsupported = $('unsupported');
  const newEmail = $('new-email');
  const firstTitle = 'Connect your AI app';
  const nextSteps = $('next-steps');
  let config, email = '', accessToken = '', details = null, busy = false, stage = 'email';
  let sentTo = '', nextEmailAt = 0;
  const newAccounts = new Set(); // emails without an account that the user chose to continue with


  const show = message => { status.textContent = message; };
  function render() {
    for (const [name, form] of Object.entries(forms)) {
      form.hidden = name !== stage;
      form.querySelector('fieldset').disabled = busy || name !== stage;
    }
  }
  function setStage(next) { stage = next; render(); }

  const authorizationId = parseAuthorizationId(env.window.location.href);
  if (!authorizationId || env.window.top !== env.window.self) {
    show('This connection link is not valid. Start again from your AI app.');
    for (const form of Object.values(forms)) form.hidden = true;
    return;
  }
  try { config = await env.__loadConfig(); } catch { config = null; }
  if (config?.SUPABASE_URL !== PRODUCTION_SUPABASE_URL || !isPublicSupabaseKey(config?.SUPABASE_PUBLIC_KEY)) {
    show('Sign-in is not available right now. Please try again later.');
    return;
  }

  // Call browser APIs as plain functions: invoking window.setTimeout or fetch as a
  // method of another object throws "Illegal invocation" in real browsers.
  const { fetch: request, setTimeout: startTimer, clearTimeout: stopTimer } = env;

  async function call(method, path, body) {
    const controller = new env.AbortController();
    const timer = startTimer(() => controller.abort(), 20000);
    try {
      const response = await request(`${PRODUCTION_SUPABASE_URL}${path}`, {
        method,
        headers: { apikey: config.SUPABASE_PUBLIC_KEY, ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}) },
        ...(body ? { body: JSON.stringify(body) } : {}),
        credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer', signal: controller.signal,
      });
      const data = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
      return { response, data };
    } finally { stopTimer(timer); }
  }

  async function run(action, failure) {
    if (busy) return;
    busy = true; render();
    try { await action(); } catch { show(failure); } finally { busy = false; render(); }
  }

  function go(url) {
    accessToken = '';
    env.window.location.assign(url);
  }

  const key = () => email.toLowerCase();

  // The AI connection belongs to the account signed in to the extension, so an unknown email is first
  // asked about (setup step) and only gets an account when the user goes on with it.
  function sendCode() {
    if (sentTo === key() && Date.now() < nextEmailAt) { show('Please wait a minute before requesting another code.'); return; }
    void run(async () => {
      show('Sending a sign-in code...');
      const { response, data } = await call('POST', '/auth/v1/otp', { email, create_user: newAccounts.has(key()) });
      if (response.ok) {
        sentTo = key(); nextEmailAt = Date.now() + 60000;
        codeInput.value = '';
        setStage('code');
        show(`We sent a code to ${email}. Enter it here. Check your spam folder too.`);
      } else if (data?.error_code === 'otp_disabled' && !newAccounts.has(key())) {
        newEmail.textContent = email;
        setStage('setup');
        title.textContent = 'You need our free extension too';
        show('No code was sent yet.');
      } else {
        show(response.status === 429 ? 'Please wait a minute before requesting another code.'
          : 'We could not send a code to this email. Check it for typing mistakes and try again.');
      }
    }, 'We could not send a code. Please try again.');
  }

  function otherEmail() {
    if (busy) return;
    title.textContent = firstTitle;
    setStage('email');
    emailInput.focus?.();
    show('Enter the email you use in the Auto Everything Flow extension.');
  }

  forms.email.addEventListener('submit', event => {
    event.preventDefault();
    if (stage !== 'email' || busy) return;
    email = String(emailInput.value || '').trim();
    if (!/^[^\s@]{1,64}@[^\s@]{1,255}$/.test(email)) { show('Enter the email address you use in the extension.'); return; }
    sendCode();
  });

  forms.setup.addEventListener('submit', event => {
    event.preventDefault();
    if (stage !== 'setup' || busy) return;
    newAccounts.add(key());
    title.textContent = firstTitle;
    sendCode();
  });
  $('setup-other').addEventListener('click', otherEmail);
  $('code-other').addEventListener('click', otherEmail);
  $('resend').addEventListener('click', () => { if (stage === 'code' && !busy) sendCode(); });

  forms.code.addEventListener('submit', event => {
    event.preventDefault();
    if (stage !== 'code') return;
    void run(async () => {
      const token = String(codeInput.value || '').trim();
      codeInput.value = '';
      if (!/^[0-9]{6,10}$/.test(token)) { show('Enter the full code from your email.'); return; }
      const { response, data } = await call('POST', '/auth/v1/verify', { email, token, type: 'email' });
      if (!response.ok || typeof data?.access_token !== 'string' || data.user?.is_anonymous !== false
          || String(data.user?.email || '').toLowerCase() !== email.toLowerCase()) {
        show('The code could not be verified. Check it, or send a new code after a minute.');
        return;
      }
      accessToken = data.access_token;
      delete data.access_token; delete data.refresh_token;
      const res = await call('GET', `/auth/v1/oauth/authorizations/${encodeURIComponent(authorizationId)}`);
      if (!res.response.ok || !res.data) {
        show('This connection request has expired. Start again from your AI app.');
        return;
      }
      if (typeof res.data.redirect_url === 'string' && !res.data.authorization_id) {
        const target = safeStandaloneRedirect(res.data.redirect_url);
        if (target) { show('Already connected. Returning to your AI app...'); go(target); }
        else show('This app is not supported.');
        return;
      }
      details = res.data;
      const label = allowedRedirect(details.redirect_uri);
      appName.textContent = String(details.client?.name || label || 'An AI app').slice(0, 80);
      try { appHost.textContent = new URL(details.redirect_uri).host; } catch { appHost.textContent = ''; }
      accountEmail.textContent = String(details.user?.email || email);
      approveButton.hidden = !label;
      unsupported.hidden = Boolean(label);
      nextSteps.hidden = !label || !newAccounts.has(key());
      setStage('consent');
      title.textContent = label ? `Connect ${label}?` : 'This app is not supported';
      show(label ? 'Review what this AI app will be able to do, then approve or deny.' : 'Only Claude, ChatGPT, Codex, Gemini and Antigravity can connect. Deny this request.');
    }, 'Sign-in could not be verified. Please try again.');
  });

  async function decide(action) {
    if (stage !== 'consent' || !details) return;
    if (action === 'approve' && !allowedRedirect(details.redirect_uri)) return;
    await run(async () => {
      const { response, data } = await call('POST', `/auth/v1/oauth/authorizations/${encodeURIComponent(authorizationId)}/consent`, { action });
      const target = response.ok ? safeRedirectUrl(data?.redirect_url, details.redirect_uri) : null;
      if (!target) {
        show(action === 'approve' ? 'The connection could not be completed. Start again from your AI app.' : 'Request denied. You can close this page.');
        return;
      }
      show(action === 'approve' ? 'Connected. Returning to your AI app...' : 'Denied. Returning to your AI app...');
      go(target);
    }, 'Something went wrong. Start again from your AI app.');
  }
  approveButton.addEventListener('click', () => { void decide('approve'); });
  denyButton.addEventListener('click', () => { void decide('deny'); });

  render();
  show('Sign in with the email you use in the Auto Everything Flow extension.');
}

if (typeof document !== 'undefined' && document.body?.dataset.page === 'oauth-consent') {
  void startConsent({ document, window, fetch: fetch.bind(globalThis), AbortController, setTimeout, clearTimeout,
    __loadConfig: () => import('./billing-config.mjs') });
}
