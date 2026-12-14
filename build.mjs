import { cp, readdir, readFile, writeFile } from 'node:fs/promises';
import { Marked } from 'marked';
import katex from 'katex';

function mathToken(displayMode) {
  const name = displayMode ? 'displayMath' : 'inlineMath';
  const delimiter = displayMode ? '$$' : '$';
  const pattern = displayMode
    ? /^\$\$[ \t]*\n([\s\S]+?)\n\$\$[ \t]*(?:\n|$)/
    : /^\$(?!\$)((?:\\.|[^$\n])+?)\$(?!\$)/;
  return {
    name,
    level: displayMode ? 'block' : 'inline',
    start: (source) => source.indexOf(delimiter),
    tokenizer(source) {
      const match = pattern.exec(source);
      if (match) return { type: name, raw: match[0], text: match[1].trim() };
    },
    renderer(token) {
      const formula = katex.renderToString(token.text, { displayMode, output: 'htmlAndMathml' });
      return displayMode
        ? '<div class="math-display" id="eq-' + token.number + '">' + formula +
          '<span class="equation-number">(' + token.number + ')</span></div>\n'
        : formula;
    },
  };
}

const markdown = new Marked({ extensions: [mathToken(true), mathToken(false)] });
markdown.use({
  renderer: {
    heading(token) {
      if (!token.sectionId) return false;
      const { depth, sectionId, tokens } = token;
      return '<h' + depth + ' id="' + sectionId + '">' + this.parser.parseInline(tokens) + '</h' + depth + '>\n';
    },
  },
});
const textParser = new markdown.Parser();
const textRenderer = new markdown.TextRenderer();
const segmenter = new Intl.Segmenter('en', { granularity: 'word' });
const katexDist = new URL('./', import.meta.resolve('katex'));
const mathAssets = new URL('./dist/katex/', import.meta.url);
await cp(new URL('katex.min.css', katexDist), new URL('katex.min.css', mathAssets));
await cp(new URL('../LICENSE', katexDist), new URL('LICENSE', mathAssets));
await cp(new URL('fonts/', katexDist), new URL('fonts/', mathAssets), {
  recursive: true, filter: path => !path.endsWith('.ttf') && !path.endsWith('.woff')
});

const source = new URL('./entries/', import.meta.url);
const output = new URL('./dist/entries.js', import.meta.url);
const files = (await readdir(source)).filter((filename) => filename.endsWith('.md'));

function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

const entries = await Promise.all(files.map(async (filename) => {
  try {
    const id = filename.slice(0, -3);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('Use a lowercase URL slug as the filename.');
    const raw = (await readFile(new URL(filename, source), 'utf8')).replaceAll('\r\n', '\n');
    const frontMatter = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw);
    if (!frontMatter) throw new Error('Add a JSON metadata block between two --- lines.');
    const [, metadata, body] = frontMatter;
    const { title, summary, updated, updateNote = '', aliases = [], tags = [], history = [], sample = false } = JSON.parse(metadata);
    if (![title, summary, body].every((value) => typeof value === 'string' && value.trim())) {
      throw new Error('A title, summary, and Markdown body are required.');
    }
    if (!Array.isArray(aliases) || aliases.some((alias) => typeof alias !== 'string' || !alias.trim())) {
      throw new Error('Aliases must be an array of nonempty strings.');
    }
    if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string' || !tag.trim())) {
      throw new Error('Tags must be an array of nonempty strings.');
    }
    if (!isDate(updated) || !Array.isArray(history) || typeof updateNote !== 'string') {
      throw new Error('Provide a YYYY-MM-DD updated date, an optional update note, and a history array.');
    }
    const revisions = new Map();
    for (const record of history) {
      const { date, note = '' } = typeof record === 'string' ? { date: record } : (record ?? {});
      if (!isDate(date) || date > updated || typeof note !== 'string') {
        throw new Error('History accepts dates or { date, note } records on or before updated.');
      }
      if (note.trim() || !revisions.has(date)) revisions.set(date, note.trim());
    }
    if (updateNote.trim() || !revisions.has(updated)) revisions.set(updated, updateNote.trim());

    const tokens = markdown.lexer(body);
    const words = [];
    const prose = [];
    const sections = [];
    const sectionIds = new Set();
    let equationNumber = 0;
    markdown.walkTokens(tokens, (token) => {
      if (token.type === 'displayMath') token.number = ++equationNumber;
      if (token.type === 'heading' && token.depth >= 2) {
        const label = textParser.parseInline(token.tokens, textRenderer);
        const base = label.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
        let sectionId = base;
        for (let suffix = 2; sectionIds.has(sectionId); suffix++) sectionId = base + '-' + suffix;
        sectionIds.add(sectionId);
        token.sectionId = sectionId;
        sections.push({ id: sectionId, label, depth: token.depth });
      }
      if (!token.tokens && ['text', 'code', 'codespan', 'escape', 'inlineMath', 'displayMath'].includes(token.type)) {
        words.push(token.text);
      }
      if (!token.tokens && ['text', 'codespan', 'escape'].includes(token.type)) prose.push(token.text);
    });
    const wordCount = [...segmenter.segment(prose.join(' '))].filter((segment) => segment.isWordLike).length;
    return {
      id, title, summary, updated, sample: sample === true,
      tags: [...new Set(tags.map((tag) => tag.trim()))],
      sections, wordCount,
      history: [...revisions.keys()].sort(),
      updateNotes: Object.fromEntries([...revisions].filter(([, note]) => note)),
      search: [title, summary, ...tags, ...aliases, ...words].join('\n').normalize('NFKC').toLocaleLowerCase('en'),
      html: markdown.parser(tokens),
    };
  } catch (error) {
    throw new Error(filename + ': ' + error.message, { cause: error });
  }
}));

entries.sort((a, b) => b.updated.localeCompare(a.updated) || a.id.localeCompare(b.id));
await writeFile(output, '// Generated by npm run build. Edit entries/*.md.\nwindow.wikiEntries = ' + JSON.stringify(entries, null, 2) + ';\n');
console.log('Indexed ' + entries.length + ' wiki entries.');
