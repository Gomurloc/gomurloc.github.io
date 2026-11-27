// Player comments under a game (giscus: GitHub Discussions, category "Announcements").
// The site makes no outside requests on its own, so giscus loads only after the visitor
// presses the button in the box.
const GISCUS = {
  repo: 'Gomurloc/gomurloc.github.io',
  repoId: 'R_kgDOVYxVVw',
  category: 'Announcements',
  categoryId: 'DIC_kwDOVYxVV84DMFVS',
};

function mount(box) {
  const s = document.createElement('script');
  s.src = 'https://giscus.app/client.js';
  s.async = true;
  s.crossOrigin = 'anonymous';
  const attrs = {
    'data-repo': GISCUS.repo,
    'data-repo-id': GISCUS.repoId,
    'data-category': GISCUS.category,
    'data-category-id': GISCUS.categoryId,
    'data-mapping': 'specific',
    'data-term': box.dataset.term,
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': 'transparent_dark',
    'data-lang': box.dataset.lang || 'ko',
  };
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  box.classList.add('is-loaded');
  box.append(s);
}

export function initComments(doc) {
  for (const box of doc.querySelectorAll('[data-comments]')) {
    const btn = box.querySelector('[data-comments-open]');
    if (!btn) continue;
    btn.hidden = false;
    btn.addEventListener('click', () => { btn.remove(); mount(box); }, { once: true });
  }
}
