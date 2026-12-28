// "Ask us anything": sign in with Google, send a question, see your own answers.
// The owner's account also gets the inbox here. No ads and no analytics on this page, because it holds
// the sign-in. The token lives only in page memory; reloading the page signs you out.
import { SUPABASE_URL, SUPABASE_PUBLIC_KEY } from './billing-config.mjs';

const PAGE = 'https://www.autoeverythingflow.com/ask.html';
const DRAFT = 'ask-draft', SIGN_IN = 'ask-sign-in';
const $ = id => document.getElementById(id);
const form = $('ask-form'), field = form.querySelector('fieldset'), question = $('question'), status = $('ask-status');

const store = {
  get(key) { try { return sessionStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { sessionStorage.setItem(key, value); return true; } catch { return false; } },
  drop(key) { try { sessionStorage.removeItem(key); } catch { /* nothing stored */ } },
};

const SAY = {
  sent: 'Thank you! Your question is on its way to us. Come back here and sign in to see the answer.',
  already_sent: 'We already have this question from you. The answer will appear below.',
  too_short: 'Please write a little more, so that we can help.',
  too_long: 'Please shorten your question to 1,000 characters.',
  daily_limit: 'That was a lot of questions for one day. Please send the next one tomorrow.',
  full: 'We have a lot of questions waiting right now. Please try again in a few days or use the contact page.',
  sign_in: 'Your sign-in ran out. Press the button to sign in again; your text stays here.',
};
const FAILED = 'We could not reach our server. Your text is still here; please try again in a minute.';

let token = '', busy = false;
const say = text => { status.textContent = text; };
const el = (tag, attributes = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), attributes);
  node.append(...children);
  return node;
};

function render() {
  field.disabled = busy;
  $('sign-in').disabled = busy;
  $('sign-in').hidden = Boolean(token);
  $('google').style.display = token ? 'none' : '';
  $('send-label').textContent = token ? 'Send question' : 'Continue with Google and send';
  $('count').textContent = question.value.length > 700 ? `${question.value.length} / 1000` : '';
}

async function call(path, body) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 20000);
  try {
    const response = await fetch(`${SUPABASE_URL}${path}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_PUBLIC_KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body), credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: stop.signal,
    });
    if (response.status === 401 && token) { token = ''; return { ok: false, code: 'sign_in' }; }
    if (!response.ok) throw new Error(String(response.status));
    return await response.json();
  } finally { clearTimeout(timer); }
}
const rpc = (name, body = {}) => call(`/rest/v1/rpc/${name}`, body);

async function run(action, failure = FAILED) {
  if (busy) return;
  busy = true; render();
  try { await action(); } catch { say(failure); } finally { busy = false; render(); }
}

const base64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// Google sign-in with PKCE: only this tab, which holds the verifier, can use the code that comes back.
async function signIn(send) {
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = base64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  store.set(DRAFT, question.value);
  if (!store.set(SIGN_IN, JSON.stringify({ verifier, send }))) { say('Your browser blocks the storage this sign-in needs. Please use the contact page.'); return; }
  say('Opening Google...');
  const query = new URLSearchParams({ provider: 'google', prompt: 'select_account', redirect_to: PAGE, code_challenge: challenge, code_challenge_method: 's256' });
  location.assign(`${SUPABASE_URL}/auth/v1/authorize?${query}`);
}

async function send() {
  say('Sending...');
  const reply = await rpc('site_ask', { p_question: question.value });
  say(SAY[reply.code] || FAILED);
  if (reply.ok) { question.value = ''; store.drop(DRAFT); await load(); }
}

async function load() {
  const reply = await rpc('site_my_questions');
  if (!reply.ok) { say(SAY[reply.code] || FAILED); return; }
  showMine(reply.mine);
  showInbox(reply.owner ? reply.inbox : null);
}

// Deleting asks once more on the same button.
function deleteButton(id, text, sure) {
  const button = el('button', { type: 'button', className: 'text-button', textContent: text });
  button.addEventListener('click', () => {
    if (button.textContent !== sure) { button.textContent = sure; setTimeout(() => { button.textContent = text; }, 5000); return; }
    void run(async () => { await rpc('site_delete_question', { p_id: id }); await load(); });
  });
  return button;
}

function showMine(list) {
  const box = $('mine');
  box.hidden = !list.length;
  const state = { new: 'Waiting for an answer', private: 'Answered, only you see this', public: 'Answered, visible to everybody' };
  box.replaceChildren(el('h2', { textContent: 'Your questions' }), ...list.map(q => el('article', { className: 'item' },
    el('p', { className: 'state', textContent: state[q.status] }), el('p', { textContent: q.question }),
    ...(q.answer ? [el('p', { className: 'answer', textContent: q.answer })] : []),
    deleteButton(q.id, 'Delete', 'Really delete?'))));
}

// Only for the owner, therefore in Turkish. The server checks the account for every step.
function showInbox(list) {
  const box = $('inbox');
  box.hidden = !list;
  if (!list) return;
  const waiting = list.filter(q => q.status === 'new').length;
  const state = { new: 'Cevap bekliyor', private: 'Cevaplandı, sadece soran görüyor', public: 'Yayında, herkes görüyor' };
  box.replaceChildren(el('h2', { textContent: `Gelen sorular (${waiting} cevap bekliyor)` }),
    ...(list.length ? [] : [el('p', { className: 'small-note', textContent: 'Henüz soru yok.' })]),
    ...list.map(q => {
      const text = el('textarea', { id: `q-${q.id}`, maxLength: 1000, value: q.question });
      const answer = el('textarea', { id: `a-${q.id}`, maxLength: 4000, value: q.answer || '', placeholder: 'Cevabınız' });
      const save = open => run(async () => {
        const reply = await rpc('site_answer', { p_id: q.id, p_question: text.value, p_answer: answer.value, p_public: open });
        if (!reply.ok) { say({ length: 'Cevap boş olamaz; soru en az 10 harf olmalı.', not_found: 'Bu soru silinmiş.' }[reply.code] || SAY[reply.code] || 'Kaydedilemedi.'); return; }
        say(open ? 'Yayınlandı. Soru ve cevap artık herkese açık.' : 'Kaydedildi. Cevabı sadece soran kişi görüyor.');
        await load();
      }, 'Sunucuya ulaşılamadı. Yazdığınız duruyor, birazdan tekrar deneyin.');
      const publish = el('button', { type: 'button', className: 'button', textContent: q.status === 'public' ? 'Değişikliği yayınla' : 'Cevapla ve yayınla' });
      publish.addEventListener('click', () => save(true));
      const hide = el('button', { type: 'button', className: 'text-button', textContent: q.status === 'public' ? 'Yayından kaldır' : 'Sadece sorana göster' });
      hide.addEventListener('click', () => save(false));
      return el('article', { className: 'item' },
        el('p', { className: 'state', textContent: `${state[q.status]} · ${new Date(q.created_at).toLocaleDateString('tr-TR')}` }),
        el('label', { htmlFor: text.id, textContent: 'Soru (düzeltebilirsiniz)' }), text,
        el('label', { htmlFor: answer.id, textContent: 'Cevabınız' }), answer,
        el('div', { className: 'actions' }, publish, hide, deleteButton(q.id, 'Sil', 'Gerçekten silinsin mi?')));
    }));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (question.value.trim().length < 10) { say(SAY.too_short); question.focus(); return; }
  void run(() => (token ? send() : signIn(true)));
});
$('sign-in').addEventListener('click', () => void run(() => signIn(false)));
question.addEventListener('input', () => { store.set(DRAFT, question.value); render(); });
// Back from Google with the browser's back button: the page may come out of memory with the button still off.
addEventListener('pageshow', event => { if (event.persisted) { busy = false; say(''); render(); } });

async function start() {
  question.value = (store.get(DRAFT) || '').slice(0, 1000);
  // The panel's "Report this error" opens this page with the error's code and the version after the #.
  const report = new URLSearchParams(location.hash.slice(1)), code = (report.get('report') || '').replace(/[^\w:.-]/g, '').slice(0, 60);
  if (code) {
    const version = (report.get('v') || '').replace(/[^\d.]/g, '').slice(0, 12);
    question.value = `Error in the side panel: ${code}${version ? ` (version ${version})` : ''}\nWhat I was doing: `;
    store.set(DRAFT, question.value); history.replaceState(null, '', location.pathname + location.search);
  }
  const back = new URL(location.href).searchParams;
  let pending = null;
  try { pending = JSON.parse(store.get(SIGN_IN)); } catch { /* damaged: treat as none */ }
  store.drop(SIGN_IN);
  if ([...back.keys()].length) history.replaceState(null, '', location.pathname);
  render();
  if (back.get('error')) { say('The sign-in was not completed. Your text is still here; you can try again.'); return; }
  if (!back.get('code') || !pending?.verifier) return;
  await run(async () => {
    say('Signing you in...');
    const session = await call('/auth/v1/token?grant_type=pkce', { auth_code: back.get('code'), code_verifier: pending.verifier });
    if (!session.access_token) throw new Error('no token');
    token = session.access_token;
  }, 'The sign-in did not work. Your text is still here; please try again.');
  if (!token) return;
  await run(async () => {
    if (pending.send && question.value.trim().length >= 10) await send();
    else { say('You are signed in.'); await load(); }
  });
}
void start();
