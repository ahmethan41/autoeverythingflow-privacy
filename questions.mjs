// The published questions and answers on /whats-new.html. Loaded only when the visitor gets near them.
import { SUPABASE_URL, SUPABASE_PUBLIC_KEY } from './billing-config.mjs';

const list = document.getElementById('question-list');
const note = document.getElementById('question-note');
const SITE = 'https://www.autoeverythingflow.com/';

// Text only; the one thing that becomes a link is an address of this site inside an answer.
function withLinks(text) {
  return text.split(/(https:\/\/www\.autoeverythingflow\.com\/[A-Za-z0-9/_.#-]*[A-Za-z0-9/_-])/).map(part => {
    if (!part.startsWith(SITE)) return part;
    const link = document.createElement('a');
    link.href = part;
    link.textContent = part.replace('https://www.', '');
    return link;
  });
}

async function load() {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/site_public_questions`, {
      method: 'POST', headers: { apikey: SUPABASE_PUBLIC_KEY, 'Content-Type': 'application/json' }, body: '{}',
      credentials: 'omit', signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(String(response.status));
    const questions = await response.json();
    note.hidden = questions.length > 0;
    note.textContent = 'No answers here yet. Ask the first question!';
    list.replaceChildren(...questions.map((q, index) => {
      const item = document.createElement('details');
      item.open = index === 0;
      const title = document.createElement('summary');
      const text = document.createElement('span');
      text.textContent = q.question;
      title.append(text);
      const body = document.createElement('div');
      body.className = 'answer';
      const answer = document.createElement('p');
      answer.append(...withLinks(q.answer));
      const date = document.createElement('p');
      date.className = 'fine';
      date.textContent = `Answered by the Auto Everything Flow team, ${new Date(`${q.date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;
      body.append(answer, date);
      item.append(title, body);
      return item;
    }));
  } catch {
    note.hidden = false;
    note.textContent = 'The answers cannot be loaded right now. Please try again in a few minutes.';
  }
}

if (list && note) {
  const seen = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    seen.disconnect();
    void load();
  }, { rootMargin: '400px 0px' });
  seen.observe(note.parentElement);
}
