#!/usr/bin/env node
/**
 * Sync the upstream agency-agents roster into Fumadocs content.
 *
 * Usage:
 *   node scripts/sync-upstream.mjs [path-to-upstream-repo]
 *
 * The upstream repository is only needed when refreshing content. Generated
 * pages and data/agents.json are committed, so the site builds without it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const upstream = path.resolve(
  process.argv[2] || process.env.UPSTREAM_DIR || path.join(root, '..', 'upstream-agency-agents'),
);

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const divisions = readJson(path.join(root, 'data/divisions.json')).divisions;
const divisionsZh = readJson(path.join(root, 'data/divisions-zh.json'));
const zh = {
  ...readJson(path.join(root, 'data/agents-zh-upstream.json')),
  ...readJson(path.join(root, 'data/agents-zh-extra.json')),
};

if (!fs.existsSync(upstream)) {
  console.error(`Upstream repository not found: ${upstream}`);
  process.exit(1);
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: source };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return { data, body: source.slice(match[0].length) };
}

function walkAgents(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkAgents(full, out);
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

/** Escape characters that MDX would parse as JSX or expressions, outside code. */
function escapeMdx(text) {
  let fenceChar = '';
  let fenceLength = 0;
  let inIndentedCode = false;
  let previousBlank = true;

  return text
    .split('\n')
    .map((line) => {
      const fence = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
      const blank = line.trim() === '';
      const indented = /^(\t| {4})/.test(line);

      if (fenceChar) {
        if (
          fence &&
          fence[1][0] === fenceChar &&
          fence[1].length >= fenceLength &&
          fence[2].trim() === ''
        ) {
          fenceChar = '';
          fenceLength = 0;
        }
        previousBlank = false;
        return line;
      }
      if (fence) {
        fenceChar = fence[1][0];
        fenceLength = fence[1].length;
        inIndentedCode = false;
        previousBlank = false;
        return line;
      }

      // CommonMark indented code block: four spaces after a blank line.
      if (indented && (inIndentedCode || previousBlank)) {
        inIndentedCode = true;
        previousBlank = false;
        return line;
      }

      if (!indented) inIndentedCode = false;
      previousBlank = blank;

      return line
        .replace(/</g, '&lt;')
        .replace(/\{/g, '&#123;')
        .replace(/\}/g, '&#125;');
    })
    .join('\n');
}

const rosterDir = path.join(root, 'content/docs/roster');
fs.rmSync(rosterDir, { recursive: true, force: true });

const catalog = [];
const rosterMeta = [];

for (const [division, info] of Object.entries(divisions)) {
  const directory = path.join(upstream, division);
  if (!fs.existsSync(directory)) continue;

  const zhInfo = divisionsZh[division] || { label: info.label, description: '' };
  const agents = [];
  const usedSlugs = new Set();

  for (const file of walkAgents(directory)) {
    const source = fs.readFileSync(file, 'utf8');
    const { data, body } = parseFrontmatter(source);
    if (!data.name) continue;

    const relative = path.relative(directory, file).replace(/\\/g, '/');
    const direct = !relative.includes('/');
    let slug = path.basename(file, '.md');
    if (direct && slug.startsWith(`${division}-`)) slug = slug.slice(division.length + 1);
    if (usedSlugs.has(slug)) {
      let i = 2;
      while (usedSlugs.has(`${slug}-${i}`)) i++;
      slug = `${slug}-${i}`;
    }
    usedSlugs.add(slug);

    const translation = zh[data.name] || {};
    const entry = {
      division,
      slug,
      name: data.name,
      zhName: translation.name || data.name,
      description: translation.description || data.description || '',
      emoji: data.emoji || '✦',
      color: data.color || info.color,
      url: `/docs/roster/${division}/${slug}`,
    };
    agents.push(entry);
    catalog.push(entry);

    const cleanedBody = body.trimStart().replace(/^#\s+.*\r?\n+/, '').trim();
    const lead = `> ${entry.emoji} **${entry.name}** · ${zhInfo.label}`;
    const vibe = data.vibe ? `\n>\n> ${data.vibe.replace(/\n/g, ' ')}` : '';
    const page = `---\ntitle: ${JSON.stringify(entry.zhName)}\ndescription: ${JSON.stringify(entry.description)}\n---\n\n${lead}${vibe}\n\n${escapeMdx(cleanedBody)}\n`;
    const targetDir = path.join(rosterDir, division);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, `${slug}.md`), page, 'utf8');
  }

  agents.sort((a, b) => a.name.localeCompare(b.name));
  const slugs = agents.map((a) => a.slug);

  fs.mkdirSync(path.join(rosterDir, division), { recursive: true });
  fs.writeFileSync(
    path.join(rosterDir, division, 'meta.json'),
    `${JSON.stringify(
      {
        title: zhInfo.label,
        icon: info.icon,
        pages: ['index', ...slugs],
        defaultOpen: false,
      },
      null,
      2,
    )}\n`,
    'utf8',
  );
  fs.writeFileSync(
    path.join(rosterDir, division, 'index.mdx'),
    `---\ntitle: ${JSON.stringify(zhInfo.label)}\ndescription: ${JSON.stringify(zhInfo.description)}\nicon: ${info.icon}\n---\n\n${zhInfo.description}\n\n本部门包含 **${agents.length}** 个 Agent。\n\n<AgentGrid division=${JSON.stringify(division)} />\n`,
    'utf8',
  );

  rosterMeta.push(division);
}

catalog.sort((a, b) => a.division.localeCompare(b.division) || a.name.localeCompare(b.name));
fs.writeFileSync(path.join(root, 'data/agents.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');

fs.writeFileSync(
  path.join(rosterDir, 'meta.json'),
  `${JSON.stringify({ title: 'Agent 名册', pages: ['index', ...rosterMeta] }, null, 2)}\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(rosterDir, 'index.mdx'),
  `---\ntitle: Agent 名册\ndescription: 按部门浏览 The Agency 的全部 Agent，找到适合当前任务的专家。\n---\n\nThe Agency 将 Agent 按部门组织。选择一个部门，查看该领域的全部 Agent、专长与适用场景。\n\n<DivisionGrid />\n`,
  'utf8',
);

console.log(`Synced ${catalog.length} Agents across ${rosterMeta.length} divisions.`);
