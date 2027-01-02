#!/usr/bin/env node
// Builds the Guides and News sections and the simple text pages (About, Contact, Editorial
// policy) from Markdown files, in the site's own design. No dependencies, no build step on the
// host: run it locally, review the HTML, commit the output.
//
//   node tools/build-guides.mjs          -> writes guides/*.html, news/*.html, about.html,
//                                           contact.html, editorial-policy.html and sitemap.xml
//   node tools/build-guides.mjs --check  -> fails if any generated file is out of date
//
// Content:
//   content/guides/<slug>.md   one guide each   (front matter: title, description, category,
//                                                published, updated, verified, related,
//                                                and optional verified_in: against X's help pages,
//                                                show_cover: true + image_alt to show the cover on top)
//   content/news/<slug>.md     one news post    (front matter: title, description, published,
//                                                updated, tested, tag, image, image_alt,
//                                                related, and optional time HH:MM)
//                                                "layout: feature" gives a post a large hero of its own:
//                                                hero: a file in content/blocks, accent: words of the title
//                                                in color, tone: clay | sky, more: "label#id" for the second
//                                                button, ticks: a | b | c, jump: label#id | label#id)
//   content/pages/<slug>.md    one page each    (front matter: title, description, updated)
//   content/blocks/<name>.html hand-written HTML, put in by a line ":::include name" or by "hero:"
// A guide or news post with "draft: true" is not built, listed or linked until the line is removed.
//
// Markdown supported: ## / ### headings, paragraphs, - and 1. lists, **bold**, *italic*,
// `code`, [text](url), ![alt](src "caption"), > notes, ``` code ``` and ```prompt ``` blocks
// (a prompt block gets a Copy button; ```copy ``` is the same for commands and settings), | tables |, and one ":::cta" ... ":::" block per guide
// (a short, topic-matched box with the "Add to Chrome" button).

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.autoeverythingflow.com';
const STORE = 'https://chromewebstore.google.com/detail/auto-everything-flow-auto/pklocmmjbncflpkopogbfoimombnkbae';
const CHECK = process.argv.includes('--check');

// Pages that exist outside this generator, kept in the sitemap as they are.
const STATIC_URLS = [
  { loc: '/', lastmod: '2027-01-02', changefreq: 'weekly', priority: '1.0' },
  { loc: '/ai-connection.html', lastmod: '2027-01-02', changefreq: 'monthly', priority: '0.9' },
  { loc: '/whats-new.html', lastmod: '2027-01-02', changefreq: 'weekly', priority: '0.6' },
  { loc: '/help.html', lastmod: '2026-12-31', changefreq: 'monthly', priority: '0.7' },
  { loc: '/privacy-policy.html', lastmod: '2026-12-31', changefreq: 'yearly', priority: '0.5' },
  { loc: '/terms-of-service.html', lastmod: '2026-12-04', changefreq: 'yearly', priority: '0.5' },
];

// ---------- helpers ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const isoDate = d => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) throw Error(`bad date: ${d}`); return d; };
const niceDate = d => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Width and height of a local WebP/PNG/JPEG image, so the page reserves its space before it loads.
function imageSize(src) {
  if (!src.startsWith('/')) return null;
  const file = join(ROOT, src);
  if (!existsSync(file)) throw Error(`image not found: ${src}`);
  const b = readFileSync(file);
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (kind === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 }; }
  }
  if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length - 9;) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1], len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xc3) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  return null;
}

function frontMatter(text, file) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  return { meta, body: m[2] };
}

function inline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const url = href.replace(/&amp;/g, '&');
    if (/^https?:\/\//.test(url)) {
      const store = url.startsWith('https://chromewebstore.google.com/') ? ' data-store="inline"' : '';
      return `<a href="${esc(url)}"${store} rel="noopener">${label}</a>`;
    }
    return `<a href="${esc(url)}">${label}</a>`;
  });
  return s;
}

// Hand-written HTML from content/blocks, for the parts Markdown has no words for.
const htmlBlock = name => readFileSync(join(ROOT, 'content/blocks', `${name}.html`), 'utf8').replace(/\r\n/g, '\n').trim();

// Returns { html, toc } — toc lists the ## headings.
function markdown(src) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const toc = [];
  let i = 0;
  const para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para.length = 0; } };
  let ctas = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === ':::cta') {
      flush();
      if (++ctas > 1) throw Error('only one :::cta box per guide');
      const buf = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]);
      if (i >= lines.length) throw Error(':::cta box is not closed with :::');
      i++;
      const paras = buf.join('\n').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
      out.push(inlineBox(paras.map(p => `<p>${inline(p.replace(/\n/g, ' '))}</p>`).join('')));
      continue;
    }
    const include = line.trim().match(/^:::include ([a-z0-9-]+)$/);
    if (include) { flush(); out.push(htmlBlock(include[1])); i++; continue; }
    if (/^```/.test(line)) {
      flush();
      const kind = line.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      const code = buf.join('\n');
      if (kind === 'prompt' || kind === 'copy') {
        out.push(`<div class="prompt-card"><pre>${esc(code)}</pre><button class="btn btn-sm" type="button" data-copy="${esc(code)}"><span data-copy-label>${kind === 'copy' ? 'Copy' : 'Copy prompt'}</span></button></div>`);
      } else {
        out.push(`<pre class="code"><code>${esc(code)}</code></pre>`);
      }
      continue;
    }
    if (/^#{2,3} /.test(line)) {
      flush();
      const level = line.startsWith('### ') ? 3 : 2;
      const text = line.replace(/^#{2,3} /, '');
      const id = slugify(text);
      if (level === 2) toc.push({ id, text });
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }
    const img = line.match(/^!\[([^\]]*)\]\((\S+)(?:\s+"([^"]*)")?\)\s*$/);
    if (img) {
      flush();
      const [, alt, src, caption] = img;
      // Tall images are shown at most 620 px high, so a portrait photo does not fill the whole screen.
      const size = imageSize(src);
      const k = size ? Math.min(1, 620 / size.h) : 1;
      const dims = size ? ` width="${Math.round(size.w * k)}" height="${Math.round(size.h * k)}"` : '';
      out.push(`<figure class="guide-figure"><img src="${esc(src)}" alt="${esc(alt)}"${dims} loading="lazy" decoding="async">${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`);
      i++;
      continue;
    }
    if (/^> /.test(line)) {
      flush();
      const buf = [];
      while (i < lines.length && /^> ?/.test(lines[i])) buf.push(lines[i++].replace(/^> ?/, ''));
      out.push(`<div class="note"><div>${inline(buf.join(' '))}</div></div>`);
      continue;
    }
    if (/^\|/.test(line)) {
      flush();
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      out.push(`<div class="table-scroll"><table class="compare"><thead><tr>${head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    const li = line.match(/^(\s*)(-|\d+\.) (.*)$/);
    if (li) {
      flush();
      const ordered = /\d/.test(li[2]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)(-|\d+\.) (.*)$/);
        if (m && /\d/.test(m[2]) === ordered) { items.push(m[3]); i++; continue; }
        if (lines[i].match(/^\s{2,}\S/) && items.length) { items[items.length - 1] += ' ' + lines[i].trim(); i++; continue; }
        break;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }
    if (!line.trim()) { flush(); i++; continue; }
    para.push(line.trim());
    i++;
  }
  flush();
  return { html: out.join('\n'), toc };
}

const words = md => md.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;

// ---------- page shell ----------
const HEAD_TRACKING = `  <script defer src="/_vercel/insights/script.js"></script>
  <!-- Google Analytics 4: only on content pages, never on checkout, sign-in, welcome or goodbye pages. Consent Mode v2: EEA/UK/CH start denied until the consent message answers. -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500, region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']});
    gtag('consent', 'default', {ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'});
    gtag('js', new Date());
    gtag('config', 'G-0YGGZ2QMNN');
  </script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-0YGGZ2QMNN"></script>
  <!-- Google AdSense: only on content pages, never on checkout, sign-in, welcome or goodbye pages. -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7955377099995676" crossorigin="anonymous"></script>`;

function shell({ page, path, title, description, jsonld, body, showGuides, ogType = 'article', image = '/og-image.jpg', ticker = false, largePreview = false, feature = false }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="en" class="no-js" data-page="${page}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
${largePreview ? '  <meta name="robots" content="max-image-preview:large">\n' : ''}  <meta name="theme-color" content="#0a0a10">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/png" href="/favicon.png">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Auto Everything Flow">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE}${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
${feature ? '  <link rel="stylesheet" href="/assets/feature.css">\n  <script>document.documentElement.classList.remove(\'no-js\')</script>\n' : ''}${jsonld.map(j => `  <script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
${HEAD_TRACKING}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><img src="/logo.png" alt="" width="30" height="30">Auto Everything Flow</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      <nav class="nav" id="site-nav" aria-label="Main">
${showGuides ? '        <a href="/guides/">Guides</a>\n' : ''}${showNews ? '        <a href="/news/">News</a>\n' : ''}        <a href="/ai-connection.html">AI connection</a>
        <a href="/whats-new.html">What's new</a>
        <a href="/#features">Features</a>
        <a href="/#pricing">Pricing</a>
        <a href="/help.html">Help</a>
        <a class="btn btn-sm btn-primary desktop-only" data-store="nav" href="${STORE}">Add to Chrome</a>
      </nav>
    </div>
  </header>

  <main id="main">
${ticker ? tickerHtml() + '\n' : ''}${body}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="row" style="justify-content:space-between">
        <a class="brand" href="/"><img src="/logo.png" alt="" width="30" height="30">Auto Everything Flow</a>
        <nav class="foot-links" aria-label="Footer">
${showGuides ? '          <a href="/guides/">Guides</a>\n' : ''}${showNews ? '          <a href="/news/">News</a>\n' : ''}          <a href="/ai-connection.html">AI connection</a>
          <a href="/whats-new.html">What's new</a>
          <a href="/help.html">Help</a>
          <a href="/subscribe.html">Pro</a>
          <a href="/about.html">About</a>
          <a href="/editorial-policy.html">Editorial policy</a>
          <a href="/privacy-policy.html">Privacy</a>
          <a href="/terms-of-service.html">Terms</a>
          <a href="/contact.html">Contact</a>
        </nav>
      </div>
      <p class="legal">Auto Everything Flow is independent software. It is not affiliated with, endorsed by or sponsored by Google or Anthropic. It is not affiliated with OpenAI either. Google Flow, Veo, Nano Banana and Gemini are trademarks of Google LLC. Claude is a trademark of Anthropic, PBC. ChatGPT is a trademark of OpenAI.</p>
      <p>&copy; <span data-year>2026</span> Auto Everything Flow</p>
    </div>
  </footer>

  <script src="/assets/site.js" defer></script>
${feature ? '  <script src="/assets/feature.js" defer></script>\n' : ''}</body>
</html>
`;
}

const breadcrumb = items => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

// Store button for computers; phones cannot install Chrome extensions, so they get "Send to my computer".
const storeButtons = (placement, label = 'Add to Chrome — free') => `<a class="btn btn-primary desktop-only" data-store="${placement}" href="${STORE}">${label}</a><button class="btn touch-only" type="button" data-share><span data-share-label>Send to my computer</span></button>`;

const EXTENSION_BOX = `        <aside class="guide-cta" aria-label="About the extension">
          <div>
            <p class="eyebrow" style="margin:0 0 6px">Doing this a lot?</p>
            <h2>Let a Chrome extension do the clicking</h2>
            <p>We make Auto Everything Flow, a Chrome extension that sends a whole list of prompts to Google Flow for you, downloads every result at once and can reuse a saved character in every prompt. With the AI connection, your AI app can run these jobs for you.</p>
            <ul class="guide-cta-plans">
              <li><strong>Free:</strong> 10 generations and 10 downloads every 24 hours, by hand or through your AI. 3 AI jobs to try.</li>
              <li><strong>Pro, $5.99/month:</strong> no extension limits on generations, downloads or AI jobs, and priority support.</li>
            </ul>
            <p class="fine">Both plans use your own Google Flow account and credits; the extension does not add Flow credits.</p>
          </div>
          <div class="guide-cta-actions">${storeButtons('guide-cta')}<a class="guide-cta-link" data-pro="guide-cta" href="/#pricing">Compare Free and Pro</a></div>
        </aside>`;

// One short, topic-matched box near the top of an article: a ":::cta" block in the Markdown.
const inlineBox = text => `<aside class="guide-cta guide-cta-inline" aria-label="About the extension"><div>${text}<p class="fine">Free plan: 10 generations and 10 downloads every 24 hours. For Chrome on a computer.</p></div><div class="guide-cta-actions">${storeButtons('article-top')}</div></aside>`;

// ---------- build ----------
function readDir(dir) {
  const full = join(ROOT, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full).filter(f => f.endsWith('.md')).sort().map(f => {
    const slug = f.replace(/\.md$/, '');
    if (!/^[a-z0-9-]+$/.test(slug)) throw Error(`bad file name: ${f}`);
    const { meta, body } = frontMatter(readFileSync(join(full, f), 'utf8'), f);
    for (const key of ['title', 'description']) if (!meta[key]) throw Error(`${f}: missing ${key}`);
    if (meta.description.length > 170) throw Error(`${f}: description over 170 characters`);
    return { slug, meta, body };
  });
}

const outputs = new Map();
const allGuides = readDir('content/guides').map(d => ({ ...d, kind: 'guides' }));
const allNews = readDir('content/news').map(d => ({ ...d, kind: 'news' }));
const guides = allGuides.filter(g => g.meta.draft !== 'true');
const news = allNews.filter(n => n.meta.draft !== 'true');
const pages = readDir('content/pages');
// A link to a guide or news post that is still a draft becomes plain text until it is published.
const draftHrefs = [...allGuides, ...allNews].filter(d => d.meta.draft === 'true').map(d => `/${d.kind}/${d.slug}.html`);
for (const doc of [...guides, ...news, ...pages]) {
  for (const href of draftHrefs) {
    doc.body = doc.body.replace(new RegExp(`\\[([^\\]]+)\\]\\(${href.replace(/\./g, '\\.')}\\)`, 'g'), '$1');
  }
}
const showGuides = guides.length > 0;
const showNews = news.length > 0;
const docPath = d => `/${d.kind}/${d.slug}.html`;
// "related:" may name guides and news posts; drafts and unknown names are left out.
const relatedDocs = list => (list || '').split(',').map(s => s.trim()).filter(Boolean)
  .map(s => guides.find(x => x.slug === s) || news.find(x => x.slug === s)).filter(Boolean);
const relatedBlock = (related, label) => related.length
  ? `        <section class="guide-related" aria-label="${label}"><h2>${label}</h2><ul>${related.map(r => `<li><a href="${docPath(r)}">${esc(r.meta.title)}</a></li>`).join('')}</ul></section>\n`
  : '';

// ---------- news-site pieces: lead story, cards, headline list, ticker ----------
for (const n of allNews) for (const key of ['image', 'tag']) if (!n.meta[key]) throw Error(`${n.slug}: news needs ${key}`);
for (const n of allNews) if (n.meta.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(n.meta.time)) throw Error(`${n.slug}: time must be HH:MM`);
for (const d of [...allGuides, ...allNews]) if (d.meta.image && !existsSync(join(ROOT, d.meta.image))) throw Error(`${d.slug}: image not found: ${d.meta.image}`);
// Cover picture from "image:" in the front matter (required for news); otherwise a guide's first picture.
const thumbOf = d => d.meta.image || ((d.body.match(/^!\[[^\]]*\]\((\S+)/m) || [])[1] || '/og-image.jpg');
// Link previews (Facebook, WhatsApp, LinkedIn) use a JPEG copy of the cover when there is one.
const ogOf = src => { if (!src) return undefined; const jpg = src.replace(/\.webp$/, '.jpg'); return existsSync(join(ROOT, jpg)) ? jpg : src; };
const tagOf = d => d.kind === 'news' ? d.meta.tag : 'Guide';
// "time: HH:MM" (optional, news only) orders posts published on the same day.
const stamp = d => `${d.meta.published}T${d.meta.time || '00:00'}`;
const byNewest = (a, b) => stamp(b).localeCompare(stamp(a))
  || (a.kind === b.kind ? 0 : a.kind === 'news' ? -1 : 1) || a.slug.localeCompare(b.slug);
// Everything readable, newest first; news comes before a guide from the same day.
// Guides about error messages are for people who search for them, not for the front page.
const feed = [...news, ...guides.filter(g => g.meta.category !== 'Fix a problem')].sort(byNewest);
const newsSorted = [...news].sort(byNewest);
// The title below the picture says what it shows, so the picture itself is decorative (alt="").
const thumbImg = (d, eager = false) => {
  const src = thumbOf(d);
  const size = imageSize(src) || { w: 1200, h: 675 };
  return `<img src="${esc(src)}" alt="" width="${size.w}" height="${size.h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
};
const kicker = (d, tag = tagOf(d)) => `<span class="news-kicker"><span class="news-tag${d.kind === 'guides' ? ' is-guide' : ''}">${esc(tag)}</span><time datetime="${d.meta.published}">${niceDate(d.meta.published)}</time></span>`;
const readMore = d => `<span class="news-more">${d.kind === 'news' ? 'Read the story' : 'Read the guide'} <span aria-hidden="true">→</span></span>`;
const leadStory = (d, placement, h = 'h2') => `        <a class="news-lead" href="${docPath(d)}" data-news="${placement}">
          <span class="news-lead-media">${thumbImg(d, true)}</span>
          <span class="news-lead-body">${kicker(d)}<${h} class="news-lead-title">${esc(d.meta.title)}</${h}><span class="news-lead-text">${esc(d.meta.description)}</span>${readMore(d)}</span>
        </a>`;
const newsCard = (d, placement, tag) => `          <a class="news-card" href="${docPath(d)}" data-news="${placement}"><span class="news-card-media">${thumbImg(d)}</span><span class="news-card-body">${kicker(d, tag)}<h3 class="news-card-title">${esc(d.meta.title)}</h3><span class="news-card-text">${esc(d.meta.description)}</span>${readMore(d)}</span></a>`;
const headline = (d, placement) => `            <a class="news-compact" href="${docPath(d)}" data-news="${placement}"><span class="news-compact-media">${thumbImg(d)}</span><span class="news-compact-body">${kicker(d)}<h3 class="news-compact-title">${esc(d.meta.title)}</h3></span></a>`;

// A slow headline ticker with a pause button. The second copy of the list only makes the loop
// seamless: it is hidden from screen readers and from the keyboard. With "reduce motion" it does
// not scroll; site.js shows one headline at a time instead.
function tickerHtml() {
  // News first; guides only fill what is left.
  const items = [...feed.filter(d => d.kind === 'news'), ...feed.filter(d => d.kind !== 'news')].slice(0, 8);
  if (!items.length) return '';
  const copies = Math.max(1, Math.ceil(6 / items.length));
  const seq = Array.from({ length: copies }, () => items).flat();
  const item = (d, hidden) => `<li${hidden ? ' aria-hidden="true"' : ''}><a href="${docPath(d)}"${hidden ? ' tabindex="-1"' : ' data-news="ticker"'}><span class="news-ticker-tag${d.kind === 'guides' ? ' is-guide' : ''}">${esc(tagOf(d))}</span><span class="news-ticker-title">${esc(d.meta.title)}</span></a></li>`;
  const list = second => `<ul class="news-ticker-list"${second ? ' aria-hidden="true"' : ''}>${seq.map((d, i) => item(d, second || i >= items.length)).join('')}</ul>`;
  const seconds = Math.max(30, Math.round(seq.reduce((n, d) => n + d.meta.title.length + 8, 0) * 0.17));
  return `    <div class="news-ticker" role="region" aria-label="Latest from Flow News">
      <div class="wrap news-ticker-inner">
        <a class="news-ticker-label" href="/news/" data-news="ticker-label"><span class="news-ticker-dot" aria-hidden="true"></span>Flow News</a>
        <div class="news-ticker-viewport">
          <div class="news-ticker-move" style="--ticker-time:${seconds}s">${list(false)}${list(true)}</div>
        </div>
        <button class="news-ticker-pause" type="button" aria-pressed="false" aria-label="Pause the headlines" data-ticker-pause><svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></button>
      </div>
    </div>`;
}

// The homepage is written by hand; these blocks inside it are kept up to date by this script.
function homeLatest() {
  if (!feed.length) return '';
  const first = newsSorted[0] || feed[0];
  const side = feed.filter(d => d !== first).slice(0, 4);
  return `    <section class="section news-home" id="latest" aria-labelledby="latest-title">
      <div class="wrap">
        <div class="news-home-head">
          <div>
            <p class="eyebrow"><span class="news-live-dot" aria-hidden="true"></span>Flow News and guides</p>
            <h2 id="latest-title">What's new in AI and Google Flow</h2>
            <p class="muted">The AI stories people are talking about, and Flow changes tested in a real account.</p>
          </div>
          <div class="news-home-links"><a class="btn btn-sm" href="/news/" data-news="home-all-news">All news</a><a class="btn btn-sm" href="/guides/" data-news="home-all-guides">All guides</a></div>
        </div>
        <div class="news-home-grid">
${leadStory(first, 'home-lead', 'h3')}
          <div class="news-home-side">
${side.map(d => headline(d, 'home-list')).join('\n')}
          </div>
        </div>
      </div>
    </section>`;
}

for (const g of guides) {
  const { meta } = g;
  for (const key of ['category', 'published', 'updated', 'verified']) if (!meta[key]) throw Error(`${g.slug}: missing ${key}`);
  [meta.published, meta.updated, meta.verified].forEach(isoDate);
  const { html, toc } = markdown(g.body);
  const minutes = Math.max(2, Math.round(words(g.body) / 220));
  const path = `/guides/${g.slug}.html`;
  const related = relatedDocs(meta.related);
  g.path = path; g.minutes = minutes;
  const body = `    <article class="section guide">
      <div class="wrap-narrow">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/guides/">Guides</a> <span aria-hidden="true">/</span> <span>${esc(meta.category)}</span></nav>
        <h1>${esc(meta.title)}</h1>
        <p class="lead muted">${esc(meta.description)}</p>
        <p class="guide-meta">By the Auto Everything Flow team · Updated ${niceDate(meta.updated)} · Last verified ${esc(meta.verified_in || 'in Google Flow')} on ${niceDate(meta.verified)} · ${minutes} min read</p>
${meta.show_cover === 'true' && meta.image ? (c => `        <figure class="news-cover"><img src="${esc(meta.image)}" alt="${esc(meta.image_alt || '')}" width="${c.w}" height="${c.h}" decoding="async" fetchpriority="high"></figure>\n`)(imageSize(meta.image)) : ''}${toc.length > 2 ? `        <nav class="guide-toc" aria-label="On this page"><p>On this page</p><ol>${toc.map(t => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol></nav>\n` : ''}        <div class="prose guide-body">
${html}
        </div>
${EXTENSION_BOX}
${relatedBlock(related, 'Related guides')}        <p class="fine guide-disclaimer">This is an independent guide. It is not made or endorsed by Google. Menu names and credit costs in Google Flow change from time to time; this guide was last checked on ${niceDate(meta.verified)}. Spotted something out of date? <a href="/contact.html">Tell us</a>.</p>
      </div>
    </article>`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: meta.title, description: meta.description,
      datePublished: meta.published, dateModified: meta.updated, mainEntityOfPage: SITE + path,
      author: { '@type': 'Organization', name: 'Auto Everything Flow', url: SITE + '/about.html' },
      publisher: { '@type': 'Organization', name: 'Auto Everything Flow', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } },
      image: SITE + (meta.image || '/og-image.jpg') },
    breadcrumb([['Home', '/'], ['Guides', '/guides/'], [meta.title, path]]),
  ];
  outputs.set(`guides/${g.slug}.html`, shell({ page: `guide-${g.slug}`, path, title: `${meta.title} | Auto Everything Flow`, description: meta.description, jsonld, body, showGuides, ticker: true, image: ogOf(meta.image), largePreview: true }));
}

if (showGuides) {
  const cats = [...new Set(guides.map(g => g.meta.category))];
  const body = `    <section class="section news-index">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span>Guides</span></nav>
        <header class="news-index-head">
          <p class="eyebrow">Guides</p>
          <h1>Google Flow guides</h1>
          <p class="lead muted">Practical, tested walkthroughs for Google Flow, Veo and Nano Banana: prompts, characters, credits, batches and downloads. Written by the team behind Auto Everything Flow and checked in a real Flow account.</p>
        </header>
${cats.map(c => `        <h2 class="news-section-title">${esc(c)}</h2>
        <div class="news-grid">
${guides.filter(g => g.meta.category === c).sort(byNewest).map(g => newsCard(g, 'guides-index', c)).join('\n')}
        </div>`).join('\n')}
        <p class="fine guide-disclaimer">How we write these guides: see our <a href="/editorial-policy.html">editorial policy</a>.${showNews ? ' What changed in Flow lately: <a href="/news/">Flow News</a>.' : ''}</p>
      </div>
    </section>`;
  const jsonld = [breadcrumb([['Home', '/'], ['Guides', '/guides/']])];
  outputs.set('guides/index.html', shell({ page: 'guides', path: '/guides/', title: 'Google Flow Guides: Veo, Nano Banana, Prompts and Workflows | Auto Everything Flow', description: 'Practical, tested Google Flow guides: Veo and Nano Banana prompts, consistent characters, credits, batch prompts and downloads.', jsonld, body, showGuides, ogType: 'website', ticker: true }));
}

// ---------- feature stories: a news post with a large hero the reader can play with ----------
const pairs = list => (list || '').split(' | ').map(s => s.trim()).filter(Boolean).map(s => { const at = s.lastIndexOf('#'); return { text: s.slice(0, at), id: s.slice(at + 1) }; });
const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function featureHero(n, dates, path) {
  const { meta } = n;
  const title = esc(meta.title).replace(/(\d) (?=[A-Za-z])/g, '$1&nbsp;'), accent = esc(meta.accent || '');
  if (accent && !title.includes(accent)) throw Error(`${n.slug}: accent "${meta.accent}" is not in the title`);
  const [more] = pairs(meta.more);
  const ticks = (meta.ticks || '').split(' | ').map(s => s.trim()).filter(Boolean);
  return `      <header class="ft-hero">
        <div class="wrap ft-grid">
          <div class="ft-head">
            <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/news/">News</a></nav>
            ${kicker(n)}
            <h1>${accent ? title.replace(accent, `<span class="accent">${accent}</span>`) : title}</h1>
          </div>
          <div class="ft-stage">
${htmlBlock(meta.hero)}
          </div>
          <div class="ft-text">
            <p class="lead">${esc(meta.lead || meta.description)}</p>
            <div class="hero-cta"><a class="btn btn-lg btn-primary desktop-only" data-store="hero" href="${STORE}">Add to Chrome — it's free</a><button class="btn btn-lg btn-primary touch-only" type="button" data-share="${path}"><span data-share-label>Send to my computer</span></button>${more ? `<a class="btn btn-lg" href="#${more.id}">${esc(more.text)}</a>` : ''}</div>
            <p class="hero-micro">${ticks.map(t => `<span>${tick}${esc(t)}</span>`).join('')}</p>
            <p class="guide-meta">By the Auto Everything Flow team · ${dates}</p>
          </div>
        </div>
      </header>`;
}

// ---------- news: what changed in Google Flow, tested in a real account ----------
for (const n of news) {
  const { meta } = n;
  // "tested:" = we tried it in our own Flow account. "checked:" = AI news written from public announcements and reports.
  for (const key of ['published', 'updated']) if (!meta[key]) throw Error(`${n.slug}: missing ${key}`);
  if (!meta.tested === !meta.checked) throw Error(`${n.slug}: needs either tested: or checked:`);
  [meta.published, meta.updated, meta.tested || meta.checked].forEach(isoDate);
  const { html, toc } = markdown(n.body);
  const path = docPath(n);
  n.path = path;
  const feature = meta.layout === 'feature';
  const jumps = pairs(meta.jump);
  for (const j of [...jumps, ...pairs(meta.more)]) if (!html.includes(`id="${j.id}"`)) throw Error(`${n.slug}: nothing on the page has the id "${j.id}" (${toc.map(t => t.id).join(', ')})`);
  const dates = `Published ${niceDate(meta.published)}${meta.updated !== meta.published ? ` · Updated ${niceDate(meta.updated)}` : ''} · ${meta.tested ? `Tested in Google Flow on ${niceDate(meta.tested)}` : `Facts checked on ${niceDate(meta.checked)}`}`;
  const cover = imageSize(meta.image);
  const keep = [...new Set([...relatedDocs(meta.related), ...feed])].filter(d => d !== n).slice(0, 3);
  const body = `${feature ? `    <article class="guide news-post ft-story"${meta.tone ? ` data-tone="${esc(meta.tone)}"` : ''}>
${featureHero(n, dates, path)}
      <div class="wrap-narrow ft-body">
${jumps.length ? `        <nav class="toc" aria-label="On this page">${jumps.map(j => `<a href="#${j.id}">${esc(j.text)}</a>`).join('')}</nav>\n` : ''}` : `    <article class="section guide news-post">
      <div class="wrap-narrow">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/news/">News</a></nav>
        ${kicker(n)}
        <h1>${esc(meta.title)}</h1>
        <p class="lead muted">${esc(meta.description)}</p>
        <p class="guide-meta">By the Auto Everything Flow team · ${dates}</p>
        <figure class="news-cover"><img src="${esc(meta.image)}" alt="${esc(meta.image_alt || '')}" width="${cover.w}" height="${cover.h}" decoding="async" fetchpriority="high">${meta.checked ? '<figcaption>Illustration made with Gemini. It does not show real people or events.</figcaption>' : meta.cover_note ? `<figcaption>${esc(meta.cover_note)}</figcaption>` : ''}</figure>
`}        <div class="prose guide-body">
${html}
        </div>
${EXTENSION_BOX}
        <p class="fine guide-disclaimer">${feature ? 'This story is about our own extension and our own tests. It' : 'This is independent news coverage. It'} is not made or endorsed by ${meta.tested ? `Google. Features, limits and prices in Google Flow change often; this post describes what we saw in our own Flow account on ${niceDate(meta.tested)}.` : `any company named here. It was researched and drafted with AI tools from public announcements and reports, and describes what they said on ${niceDate(meta.checked)}. See <a href="/editorial-policy.html">how we write news</a>.`} Spotted something out of date? <a href="/contact.html">Tell us</a>.</p>
      </div>
    </article>
${keep.length ? `    <section class="news-keep" aria-labelledby="keep-reading">
      <div class="wrap">
        <h2 id="keep-reading">Keep reading</h2>
        <div class="news-grid">
${keep.map(d => newsCard(d, 'keep-reading')).join('\n')}
        </div>
      </div>
    </section>` : ''}`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: meta.title, description: meta.description,
      datePublished: meta.published, dateModified: meta.updated, mainEntityOfPage: SITE + path,
      author: { '@type': 'Organization', name: 'Auto Everything Flow', url: SITE + '/about.html' },
      publisher: { '@type': 'Organization', name: 'Auto Everything Flow', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } },
      image: SITE + meta.image },
    breadcrumb([['Home', '/'], ['News', '/news/'], [meta.title, path]]),
  ];
  outputs.set(`news/${n.slug}.html`, shell({ page: `news-${n.slug}`, path, title: `${meta.title} | Auto Everything Flow`, description: meta.description, jsonld, body, showGuides, image: ogOf(meta.image), ticker: !feature, largePreview: true, feature }));
}

if (showNews) {
  const [top, ...more] = newsSorted;
  const body = `    <section class="section news-index">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span>News</span></nav>
        <header class="news-index-head">
          <p class="eyebrow"><span class="news-live-dot" aria-hidden="true"></span>Flow News</p>
          <h1>AI and Google Flow news</h1>
          <p class="lead muted">The AI stories people are talking about, explained in plain words, and what's new in Google Flow, Veo and Nano Banana, tested in a real Flow account.</p>
        </header>
${leadStory(top, 'news-index-lead')}
${more.length ? `        <h2 class="news-section-title">More news</h2>
        <div class="news-grid">
${more.map(d => newsCard(d, 'news-index')).join('\n')}
        </div>` : ''}
        <h2 class="news-section-title">Latest guides</h2>
        <div class="news-grid">
${[...guides].sort(byNewest).slice(0, 6).map(d => newsCard(d, 'news-index-guides')).join('\n')}
        </div>
        <p class="fine guide-disclaimer">How we test and write: see our <a href="/editorial-policy.html">editorial policy</a>. All step-by-step help is in the <a href="/guides/">guides</a>.</p>
      </div>
    </section>`;
  const jsonld = [breadcrumb([['Home', '/'], ['News', '/news/']])];
  outputs.set('news/index.html', shell({ page: 'news', path: '/news/', title: 'AI and Google Flow News, Explained and Tested | Auto Everything Flow', description: "The AI stories people are talking about, in plain words, plus what's new in Google Flow, Veo and Nano Banana, tested in a real account.", jsonld, body, showGuides, ogType: 'website', image: ogOf(top.meta.image), ticker: true, largePreview: true }));
}

for (const p of pages) {
  const { meta } = p;
  isoDate(meta.updated);
  const { html } = markdown(p.body);
  const path = `/${p.slug}.html`;
  p.path = path;
  const body = `    <section class="section">
      <div class="wrap-narrow">
        <h1>${esc(meta.title)}</h1>
        <p class="guide-meta">Last updated ${niceDate(meta.updated)}</p>
        <div class="prose guide-body">
${html}
        </div>
      </div>
    </section>`;
  const jsonld = [breadcrumb([['Home', '/'], [meta.title, path]])];
  outputs.set(`${p.slug}.html`, shell({ page: p.slug, path, title: `${meta.title} | Auto Everything Flow`, description: meta.description, jsonld, body, showGuides, ogType: 'website' }));
}

// sitemap
const urls = [...STATIC_URLS,
  ...pages.map(p => ({ loc: p.path, lastmod: p.meta.updated, changefreq: 'yearly', priority: '0.4' })),
  ...(showGuides ? [{ loc: '/guides/', lastmod: guides.map(g => g.meta.updated).sort().pop(), changefreq: 'weekly', priority: '0.8' }] : []),
  ...guides.map(g => ({ loc: g.path, lastmod: g.meta.updated, changefreq: 'monthly', priority: '0.7' })),
  ...(showNews ? [{ loc: '/news/', lastmod: news.map(n => n.meta.updated).sort().pop(), changefreq: 'weekly', priority: '0.7' }] : []),
  ...newsSorted.map(n => ({ loc: n.path, lastmod: n.meta.updated, changefreq: 'monthly', priority: '0.6' })),
];
outputs.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${SITE}${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`);

// Blocks inside hand-written pages, between <!-- generated:NAME --> and <!-- /generated:NAME -->.
const blocks = [['index.html', 'news-ticker', tickerHtml()], ['index.html', 'news-latest', homeLatest()]];
for (const [rel, name, html] of blocks) {
  const prev = outputs.get(rel) ?? readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
  const open = `<!-- generated:${name} -->`, close = `<!-- /generated:${name} -->`;
  const i = prev.indexOf(open), j = prev.indexOf(close);
  if (i < 0 || j < i) throw Error(`${rel}: missing ${open} ... ${close}`);
  const closeLine = prev.lastIndexOf('\n', j) + 1;
  outputs.set(rel, prev.slice(0, i + open.length) + '\n' + (html ? html + '\n' : '') + prev.slice(closeLine));
}

let stale = 0;
for (const [rel, content] of outputs) {
  const file = join(ROOT, rel);
  // Git on Windows may check files out with CRLF line endings; compare the text, not the line endings.
  const now = existsSync(file) ? readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : null;
  if (now === content) continue;
  if (CHECK) { console.error(`out of date: ${rel}`); stale++; continue; }
  mkdirSync(dirname(file), { recursive: true });
  const crlf = existsSync(file) && readFileSync(file, 'utf8').includes('\r\n');
  writeFileSync(file, crlf ? content.replace(/\n/g, '\r\n') : content);
  console.log(`wrote ${rel}`);
}
if (CHECK && stale) process.exit(1);
console.log(`${guides.length} guides, ${news.length} news posts, ${pages.length} pages, ${urls.length} sitemap URLs`);
