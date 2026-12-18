import { Marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import './style.css';

// Alle Markdown-Dateien zur Build-Zeit als Rohtext einlesen.
// Neue Dateien in massnahmen/ erscheinen automatisch (Dev-Server lädt bei Änderungen neu).
const files = import.meta.glob('../massnahmen/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const docs = Object.entries(files)
  .map(([path, md]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '');
    const title = md.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug;
    return { slug, title, md };
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'de'));

const $nav = document.getElementById('nav');
const $content = document.getElementById('content');
const $search = document.getElementById('search');
const $toast = document.getElementById('toast');

// Elemente, die per Klick kopiert werden
const COPYABLE = 'p, li, blockquote, tr, h1, h2, h3, h4, h5, h6, pre';

function render(slug) {
  const doc = docs.find((d) => d.slug === slug) ?? docs[0];
  if (!doc) {
    $content.innerHTML = '<p>Keine Markdown-Dateien gefunden.</p>';
    return;
  }
  // Pro Rendern eine frische Instanz, damit Heading-IDs nicht hochgezählt werden
  const marked = new Marked(gfmHeadingId());
  $content.innerHTML = marked.parse(doc.md);
  for (const el of $content.querySelectorAll(COPYABLE)) el.classList.add('copyable');
  // In <li>/<blockquote> verschachtelte <p> nicht doppelt markieren
  for (const el of $content.querySelectorAll('li p, blockquote p')) el.classList.remove('copyable');
  for (const a of $content.querySelectorAll('a[href^="http"]')) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  document.title = `${doc.title} – Sanierungstexte`;
  for (const a of $nav.querySelectorAll('a')) a.classList.toggle('active', a.dataset.slug === doc.slug);
  applySearch();
  $content.scrollTop = 0;
  window.scrollTo(0, 0);
}

function buildNav() {
  $nav.innerHTML = docs
    .map((d) => `<a href="#/${d.slug}" data-slug="${d.slug}">${d.title}</a>`)
    .join('');
}

function currentSlug() {
  return decodeURIComponent(location.hash.replace(/^#\/?/, '').split('#')[0]) || docs[0]?.slug;
}

// ---------- Kopieren ----------

/** Text eines Elements, Tabellenzeilen tab-getrennt (lässt sich so in Excel einfügen). */
function textOf(el) {
  if (el.tagName === 'TR') {
    return [...el.cells].map((c) => c.innerText.trim()).join('\t');
  }
  return el.innerText.replace(/\n{3,}/g, '\n\n').trim();
}

async function copy(el) {
  const text = textOf(el);
  const html = el.tagName === 'TR' ? `<table><tr>${el.innerHTML}</tr></table>` : el.outerHTML;
  try {
    // Text + HTML: Word/Outlook übernehmen Formatierung (fett etc.), Editoren nur Text
    if (window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/plain': new Blob([text], { type: 'text/plain' }),
          'text/html': new Blob([html], { type: 'text/html' }),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(text);
    }
  } catch {
    // Fallback, z. B. wenn die Seite über http://<LAN-IP> statt localhost geöffnet wird
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) return toast('Kopieren fehlgeschlagen', true);
  }
  el.classList.remove('copied');
  void el.offsetWidth; // Animation neu starten
  el.classList.add('copied');
  const preview = text.length > 60 ? text.slice(0, 60) + '…' : text;
  toast(`Kopiert: ${preview}`);
}

let toastTimer;
function toast(msg, error = false) {
  $toast.textContent = msg;
  $toast.classList.toggle('error', error);
  $toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $toast.classList.remove('show'), 1800);
}

$content.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (link) {
    // Sprungmarken innerhalb des Dokuments selbst behandeln (Hash wird fürs Routing genutzt)
    const href = link.getAttribute('href');
    if (href?.startsWith('#')) {
      e.preventDefault();
      document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ behavior: 'smooth' });
    }
    return; // Links nicht kopieren
  }
  // Text markiert? Dann nicht überschreiben
  if (String(window.getSelection())) return;
  const el = e.target.closest('.copyable');
  if (el) copy(el);
});

// ---------- Suche ----------

function applySearch() {
  const q = $search.value.trim().toLowerCase();
  // Navigation filtern: Dokumente, die den Begriff enthalten
  for (const a of $nav.querySelectorAll('a')) {
    const d = docs.find((x) => x.slug === a.dataset.slug);
    a.hidden = !!q && !d.md.toLowerCase().includes(q);
  }
  // Treffer im aktuellen Dokument hervorheben
  for (const el of $content.querySelectorAll('.copyable')) {
    el.classList.toggle('match', !!q && el.innerText.toLowerCase().includes(q));
  }
}

$search.addEventListener('input', applySearch);
$search.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') $content.querySelector('.match')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

window.addEventListener('hashchange', () => render(currentSlug()));
buildNav();
render(currentSlug());
