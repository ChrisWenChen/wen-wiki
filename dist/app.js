'use strict';

const entries = window.wikiEntries;
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));

const home = document.querySelector('#home');
const article = document.querySelector('#article');
const input = document.querySelector('#search');
const results = document.querySelector('#results');
const resultList = document.querySelector('#entries');
const listTitle = document.querySelector('#list-title');
const resultCount = document.querySelector('#result-count');

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function link(label, href, className) {
  const node = element('a', className, label);
  node.href = href;
  return node;
}

function time(day) {
  const node = element('time', '', day);
  node.dateTime = day;
  return node;
}

function countLabel(count, singular, plural) {
  return count + ' ' + (count === 1 ? singular : plural);
}

function renderResults() {
  const query = input.value.trim().normalize('NFKC').toLocaleLowerCase('en');
  const tokens = query ? query.split(/\s+/u) : [];
  results.hidden = !tokens.length;
  if (results.hidden) {
    resultList.replaceChildren();
    resultCount.textContent = '';
    return;
  }

  const matches = entries.filter((entry) => tokens.every((token) => entry.search.includes(token)));
  resultCount.textContent = countLabel(matches.length, 'entry', 'entries');
  resultList.replaceChildren();

  for (const entry of matches) {
    const item = element('li', 'entry-row');
    item.append(
      link(entry.title, '#entry/' + entry.id, 'entry-link'),
      element('p', 'entry-summary', entry.summary),
    );
    resultList.append(item);
  }
  if (!matches.length) resultList.append(element('li', 'empty', 'No matching entries.'));
}

function route() {
  const hash = location.hash;
  if (!hash.startsWith('#entry/')) {
    article.hidden = true;
    home.hidden = false;
    document.title = 'Wen’s wiki';
    if (!hash) window.scrollTo(0, 0);
    return;
  }

  const entry = entriesById.get(hash.slice('#entry/'.length));
  const title = element('h1', '', entry?.title ?? 'Entry not found');
  title.tabIndex = -1;
  article.replaceChildren(link('Back to wiki', '#', 'breadcrumb'), title);
  if (entry) {
    const meta = element('div', 'article-meta');
    meta.append(time(entry.updated));
    if (entry.sample) meta.append(element('span', '', 'Sample entry'));
    const body = element('div', 'article-body');
    // The build step renders local Markdown. Search input never enters this HTML.
    body.innerHTML = entry.html;
    article.append(element('p', 'article-deck', entry.summary), meta, body);
  }

  home.hidden = true;
  article.hidden = false;
  document.title = title.textContent + ' | Wen’s wiki';
  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.querySelector('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!results.hidden) listTitle.focus();
});
input.addEventListener('input', renderResults);
document.querySelector('.brand').addEventListener('click', () => {
  input.value = '';
  renderResults();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
    event.target.closest('input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  if (home.hidden) location.hash = '';
  requestAnimationFrame(() => input.focus());
});
window.addEventListener('hashchange', route);
document.querySelector('#year').textContent = String(new Date().getFullYear());
renderResults();
route();
