'use strict';

const entries = window.wikiEntries;
const regularEntries = entries.filter((entry) => !entry.sample);
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));

const home = document.querySelector('#home');
const article = document.querySelector('#article');
const input = document.querySelector('#search');
const results = document.querySelector('#results');
const resultList = document.querySelector('#entries');
const listTitle = document.querySelector('#list-title');
const resultCount = document.querySelector('#result-count');
const recent = document.querySelector('#recent');
const recentList = document.querySelector('#recent-entries');
const heatGrid = document.querySelector('#heat-grid');
const heatScroll = document.querySelector('#heat-scroll');
const updates = new Map();
const dayButtons = new Map();
let activeDay = '';

for (const entry of regularEntries) {
  for (const day of entry.history) {
    if (!updates.has(day)) updates.set(day, []);
    updates.get(day).push(entry);
  }
}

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

function renderList(list, matches, emptyMessage, showDate = false) {
  list.replaceChildren();
  for (const entry of matches) {
    const item = element('li', 'entry-row');
    item.append(link(entry.title, '#entry/' + entry.id, 'entry-link'));
    if (showDate) item.append(time(entry.updated));
    item.append(element('p', 'entry-summary', entry.summary));
    list.append(item);
  }
  if (!matches.length) list.append(element('li', 'empty', emptyMessage));
}

function renderResults() {
  const query = input.value.trim().normalize('NFKC').toLocaleLowerCase('en');
  const tokens = query ? query.split(/\s+/u) : [];
  results.hidden = !activeDay && !tokens.length;
  recent.hidden = !results.hidden;
  for (const [day, button] of dayButtons) {
    button.setAttribute('aria-pressed', String(activeDay === day));
  }
  if (results.hidden) {
    resultList.replaceChildren();
    resultCount.textContent = '';
    return;
  }

  const matches = activeDay
    ? updates.get(activeDay)
    : entries.filter((entry) => tokens.every((token) => entry.search.includes(token)));
  listTitle.textContent = activeDay ? 'Updates on ' + activeDay : 'Search results';
  resultCount.textContent = countLabel(matches.length, 'entry', 'entries');
  renderList(resultList, matches, 'No matching entries.');
}

function renderActivity() {
  // Use UTC midnight for calendar arithmetic so daylight saving time never shifts the grid.
  const today = new Date();
  const end = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const oneDay = 86400000;
  const start = end.getTime() - 364 * oneDay;
  const firstWeekday = (new Date(start).getUTCDay() + 6) % 7;
  const weeks = Math.ceil((firstWeekday + 365) / 7);
  const monthName = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
  heatGrid.style.setProperty('--weeks', weeks);
  let total = 0;
  let previousMonth = -1;
  let lastLabelWeek = -5;

  for (let index = 0; index < 365; index++) {
    const date = new Date(start + index * oneDay);
    const day = date.toISOString().slice(0, 10);
    const position = index + firstWeekday;
    const week = Math.floor(position / 7);
    const weekday = position % 7;
    const month = date.getUTCMonth();
    if (month !== previousMonth && week >= lastLabelWeek + 3 && week < weeks - 1) {
      const label = element('span', 'month', monthName.format(date));
      label.style.gridColumn = String(week + 1);
      label.setAttribute('aria-hidden', 'true');
      heatGrid.append(label);
      lastLabelWeek = week;
    }
    previousMonth = month;

    const count = updates.get(day)?.length ?? 0;
    const square = element(count ? 'button' : 'span', 'day level-' + Math.min(count, 4));
    const label = day + ' · ' + countLabel(count, 'update', 'updates');
    square.title = label;
    square.style.gridColumn = String(week + 1);
    square.style.gridRow = String(weekday + 2);
    if (count) {
      square.type = 'button';
      square.setAttribute('aria-label', label);
      square.addEventListener('click', () => {
        activeDay = activeDay === day ? '' : day;
        input.value = '';
        renderResults();
        if (activeDay) listTitle.focus();
      });
      dayButtons.set(day, square);
    } else {
      square.setAttribute('aria-hidden', 'true');
    }
    heatGrid.append(square);
    total += count;
  }
  document.querySelector('#update-count').textContent = countLabel(total, 'update', 'updates') + ' in the past year';
  requestAnimationFrame(() => { heatScroll.scrollLeft = heatScroll.scrollWidth; });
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
input.addEventListener('input', () => {
  activeDay = '';
  renderResults();
});
document.querySelector('.brand').addEventListener('click', () => {
  input.value = '';
  activeDay = '';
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
renderList(recentList, regularEntries.slice(0, 5), 'No updates yet.', true);
renderActivity();
renderResults();
route();
