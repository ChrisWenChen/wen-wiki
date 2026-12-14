'use strict';

const entries = window.wikiEntries;
const regularEntries = entries.filter((entry) => !entry.sample);
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));

const home = document.querySelector('#home');
const article = document.querySelector('#article');
const input = document.querySelector('#search');
const sortButton = document.querySelector('#entry-sort');
const matchButton = document.querySelector('#tag-match-mode');
const results = document.querySelector('#results');
const resultList = document.querySelector('#entries');
const listTitle = document.querySelector('#list-title');
const resultCount = document.querySelector('#result-count');
const recent = document.querySelector('#recent');
const recentList = document.querySelector('#recent-entries');
const tagsList = document.querySelector('#tag-filters');
const tagResults = document.querySelector('#tag-results');
const tagResultTitle = document.querySelector('#tag-result-title');
const tagEntryList = document.querySelector('#tag-entries');
const heatGrid = document.querySelector('#heat-grid');
const heatScroll = document.querySelector('#heat-scroll');
const updates = new Map();
const dayButtons = new Map();
const knownTags = new Set(entries.flatMap((entry) => entry.tags ?? []));
const articleDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
let activeDay = '';
let activeTags = new Set();
let matchAll = false;
let oldestFirst = false;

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

function tagHash(tags) {
  return tags.size ? '#tag/' + [...tags].map(encodeURIComponent).join('/') : '#';
}

function readTags(hash) {
  const tags = new Set();
  if (!hash.startsWith('#tag/')) return tags;
  for (const segment of hash.slice('#tag/'.length).split('/')) {
    try {
      const tag = decodeURIComponent(segment);
      if (knownTags.has(tag)) tags.add(tag);
    } catch {
      continue;
    }
  }
  return tags;
}

function tagChip(tag) {
  const button = element('button', 'tag-chip', tag);
  button.type = 'button';
  button.dataset.tag = tag;
  button.setAttribute('aria-pressed', String(activeTags.has(tag)));
  button.addEventListener('click', () => {
    const next = new Set(activeTags);
    if (!next.delete(tag)) next.add(tag);
    location.hash = tagHash(next);
  });
  return button;
}

function renderTags() {
  const tags = [...knownTags].sort((a, b) => a.localeCompare(b, 'en'));
  if (!tags.length) {
    tagsList.append(element('li', 'empty', 'No tags yet.'));
    return;
  }
  for (const tag of tags) {
    const item = element('li');
    item.append(tagChip(tag));
    tagsList.append(item);
  }
}

function renderList(list, matches, emptyMessage, updateDay = '') {
  list.replaceChildren();
  for (const entry of matches) {
    const day = updateDay || entry.updated;
    const row = element('li', 'entry-row');
    row.append(link(entry.title, '#entry/' + entry.id, 'entry-link'), time(day),
      element('p', 'entry-summary', entry.summary));
    const note = entry.updateNotes?.[day];
    if (note) row.append(element('p', 'entry-update', note));
    if (entry.tags?.length) {
      const tags = element('div', 'entry-tags');
      tags.append(...entry.tags.map(tagChip));
      row.append(tags);
    }
    list.append(row);
  }
  if (!matches.length) list.append(element('li', 'empty', emptyMessage));
}

function renderEntries() {
  const query = input.value.trim().normalize('NFKC').toLocaleLowerCase('en');
  const tokens = query ? query.split(/\s+/u) : [];
  const matchesQuery = (entry) => tokens.every((token) => entry.search.includes(token));

  const selectedTags = [...activeTags];
  tagResults.hidden = !selectedTags.length;
  results.hidden = Boolean(selectedTags.length) || (!activeDay && !tokens.length);
  recent.hidden = !results.hidden;

  for (const [day, button] of dayButtons) {
    button.setAttribute('aria-pressed', String(activeDay === day));
  }
  for (const button of document.querySelectorAll('.tag-chip[data-tag]')) {
    button.setAttribute('aria-pressed', String(activeTags.has(button.dataset.tag)));
  }

  if (selectedTags.length) {
    const matches = entries.filter((entry) => {
      const hasTag = (tag) => (entry.tags ?? []).includes(tag);
      const matchesTags = matchAll ? selectedTags.every(hasTag) : selectedTags.some(hasTag);
      return matchesTags && matchesQuery(entry);
    });
    if (oldestFirst) matches.reverse();
    tagResultTitle.textContent = selectedTags.length === 1 ? selectedTags[0] : 'Tagged entries';
    renderList(tagEntryList, matches, 'No matching entries.');
  } else if (!results.hidden) {
    const candidates = activeDay ? (updates.get(activeDay) ?? []) : entries;
    const matches = candidates.filter(matchesQuery);
    listTitle.textContent = activeDay ? 'Updates on ' + activeDay : 'Search results';
    resultCount.textContent = countLabel(matches.length, 'entry', 'entries');
    renderList(resultList, matches, 'No matching entries.', activeDay);
  }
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
        if (activeTags.size) history.replaceState(null, '', '#');
        activeTags.clear();
        input.value = '';
        renderEntries();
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

function renderContents(entry, selected) {
  const toc = element('nav', 'article-toc');
  toc.setAttribute('aria-label', 'Table of contents');
  const list = element('ul', 'toc-list');
  for (const section of entry.sections) {
    const item = element('li', section.depth > 2 ? 'toc-indented' : '');
    const anchor = link(section.label, '#entry/' + entry.id + '/' + section.id, 'toc-link');
    if (section.id === selected) anchor.setAttribute('aria-current', 'location');
    item.append(anchor);
    list.append(item);
  }
  toc.append(element('p', 'toc-title', 'On this page'), list);
  return toc;
}

function appendUpdateHistory(body, entry) {
  const section = element('section', 'article-updates');
  const title = element('h2', '', 'Update history');
  const list = element('ul', 'update-list');
  for (const day of (entry.history ?? [entry.updated]).slice().reverse()) {
    const item = element('li');
    const date = time(day);
    date.textContent = articleDate.format(new Date(day + 'T00:00:00Z'));
    item.append(date);
    if (entry.updateNotes?.[day]) item.append(element('span', '', entry.updateNotes[day]));
    list.append(item);
  }
  section.append(title, list);
  body.append(section);
}

function route() {
  const hash = location.hash;
  if (!hash.startsWith('#entry/')) {
    article.hidden = true;
    home.hidden = false;
    document.title = 'Wen’s wiki';
    const selected = readTags(hash);
    const changed = selected.size !== activeTags.size || [...selected].some((tag) => !activeTags.has(tag));
    if (changed) {
      activeTags = selected;
      activeDay = '';
      input.value = '';
    }
    renderEntries();
    if (changed) tagsList.scrollIntoView({ block: 'nearest' });
    else if (!hash) window.scrollTo(0, 0);
    return;
  }

  const [id, requestedAnchor] = hash.slice('#entry/'.length).split('/');
  const entry = entriesById.get(id);
  const section = entry?.sections?.find((item) => item.id === requestedAnchor);
  const title = element('h1', '', entry?.title ?? 'Entry not found');
  let target = title;
  const header = element('header', 'article-header');
  header.append(link('Back to wiki', tagHash(activeTags), 'breadcrumb'), title);
  article.replaceChildren(header);

  if (entry) {
    const meta = element('div', 'article-meta');
    const published = time(entry.updated);
    published.textContent = articleDate.format(new Date(entry.updated + 'T00:00:00Z'));
    meta.append(published);
    if (Number.isInteger(entry.wordCount)) {
      meta.append(element('span', 'word-count', countLabel(entry.wordCount, 'word', 'words')));
    }
    meta.append(...(entry.tags ?? []).map(tagChip));
    if (entry.sample) meta.append(element('span', '', 'Sample entry'));

    const body = element('div', 'article-body');
    // The build step renders local Markdown. Search input never enters this HTML.
    body.innerHTML = entry.html;
    equationObserver.disconnect();
    for (const display of body.querySelectorAll('.math-display > .katex-display')) {
      equationObserver.observe(display);
    }
    if (requestedAnchor) target = body.querySelector('#' + CSS.escape(requestedAnchor)) ?? title;
    appendUpdateHistory(body, entry);
    header.append(meta);
    if (entry.sections?.length) article.append(renderContents(entry, section?.id ?? entry.sections[0].id));
    article.append(body);
  }

  home.hidden = true;
  article.hidden = false;
  document.title = title.textContent + ' | Wen’s wiki';
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (target === title) window.scrollTo(0, 0);
  else target.scrollIntoView({ block: 'start' });
}

document.querySelector('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (activeTags.size) tagResultTitle.focus();
  else if (!results.hidden) listTitle.focus();
});
input.addEventListener('input', () => {
  activeDay = '';
  renderEntries();
});
matchButton.addEventListener('click', () => {
  matchAll = !matchAll;
  matchButton.textContent = matchAll ? 'Match all' : 'Match any';
  matchButton.setAttribute('aria-label', matchAll
    ? 'Match all selected tags. Switch to matching any selected tag.'
    : 'Match any selected tag. Switch to matching all selected tags.');
  renderEntries();
});
sortButton.addEventListener('click', () => {
  oldestFirst = !oldestFirst;
  sortButton.textContent = oldestFirst ? 'Oldest' : 'Newest';
  sortButton.setAttribute('aria-label', oldestFirst
    ? 'Oldest first. Switch to newest first.'
    : 'Newest first. Switch to oldest first.');
  renderEntries();
});
document.querySelector('.brand').addEventListener('click', () => {
  input.value = '';
  activeDay = '';
  activeTags.clear();
  renderEntries();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
    event.target.closest('input, textarea, select, [contenteditable]')) return;
  event.preventDefault();
  if (home.hidden) location.hash = '';
  requestAnimationFrame(() => input.focus());
});
// KaTeX breaks at operators. Scale only indivisible groups such as aligned arrays.
function fitEquation(display) {
  const width = display.clientWidth;
  if (!width) return;
  const math = display.querySelector('.katex');
  math.style.fontSize = '';
  const widest = Math.max(0, ...Array.from(display.querySelectorAll('.katex-html > .katex-base'),
    base => base.getBoundingClientRect().width));
  if (widest > width) {
    math.style.fontSize = parseFloat(getComputedStyle(math).fontSize) * (width - 2) / widest + 'px';
  }
}
const equationObserver = new ResizeObserver(entries => {
  for (const { target } of entries) fitEquation(target);
});
document.fonts.addEventListener('loadingdone', () => {
  document.querySelectorAll('.math-display > .katex-display').forEach(fitEquation);
});
window.addEventListener('hashchange', route);
document.querySelector('#year').textContent = String(new Date().getFullYear());
renderList(recentList, regularEntries.slice(0, 10), 'No updates yet.');
renderTags();
renderActivity();
route();
