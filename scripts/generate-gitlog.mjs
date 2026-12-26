import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { renderGitlogSvg } from '../templates/gitlog.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');

const USERNAME = 'Satvik-4web';

let token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (!token) {
  try {
    token = execSync('gh auth token', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    // Unauthenticated fallback
  }
}

const headers = {
  'User-Agent': 'Satvik-4web-Terminal-Profile',
  'Accept': 'application/vnd.github.v3+json'
};
if (token) {
  headers['Authorization'] = `Bearer ${token}`;
}

function formatRelativeTime(isoDateStr) {
  if (!isoDateStr) return 'recent';
  const now = new Date();
  const date = new Date(isoDateStr);
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'today';
  if (diffDays === 1) return '1d ago';
  if (diffDays < 7) return `${diffDays}d ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 5) return `${diffWeeks}w ago`;
  const diffMonths = Math.floor(diffDays / 30);
  return `${diffMonths}mo ago`;
}

function sanitizeMessage(raw) {
  if (!raw) return 'update';
  const firstLine = String(raw).split('\n')[0].trim();
  if (!firstLine) return 'update';
  // Hide automated noise messages like refresh telemetry? Keep real work commits first
  return firstLine.replace(/\s+/g, ' ').slice(0, 60);
}

async function fetchRecentCommits() {
  console.log(`[gitlog] Querying public repos for ${USERNAME}...`);
  const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=20&sort=pushed&type=public`, { headers });
  if (!reposRes.ok) throw new Error(`Repos API error: ${reposRes.status}`);
  const repos = await reposRes.json();

  const targets = repos
    .filter(r => !r.fork && !r.private && r.name !== USERNAME)
    .slice(0, 8);

  const collected = [];
  for (const repo of targets) {
    try {
      const cRes = await fetch(`https://api.github.com/repos/${USERNAME}/${repo.name}/commits?per_page=4`, { headers });
      if (!cRes.ok) continue;
      const list = await cRes.json();
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        const msg = sanitizeMessage(item.commit?.message);
        const date = item.commit?.author?.date || item.commit?.committer?.date;
        if (!date) continue;
        collected.push({
          date: new Date(date).getTime(),
          hash: (item.sha || '').slice(0, 7),
          repo: repo.name,
          message: msg,
          time: formatRelativeTime(date)
        });
      }
    } catch {
      // skip repo on transient error
    }
  }

  collected.sort((a, b) => b.date - a.date);

  const seenRepos = new Map();
  const diverse = [];
  // Prefer variety across repos (max 2 per repo)
  for (const c of collected) {
    const count = seenRepos.get(c.repo) || 0;
    if (count < 2) {
      diverse.push(c);
      seenRepos.set(c.repo, count + 1);
    }
    if (diverse.length >= 8) break;
  }

  const finalList = diverse.length >= 5 ? diverse : collected.slice(0, 8);
  const colors = ['accentMint', 'accentPeriwinkle', 'accentAmber', 'accentMint', 'accentPeriwinkle', 'accentRose', 'accentMint', 'accentAmber'];

  return finalList.map((c, i) => ({
    ...c,
    graph: i === 0 ? '* ' : '| ',
    graphColor: colors[i % colors.length]
  }));
}

async function main() {
  const configPath = path.join(rootDir, 'theme.config.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const { themes } = config;

  let commits = [];
  try {
    commits = await fetchRecentCommits();
    console.log(`[gitlog] Loaded ${commits.length} real commits.`);
  } catch (err) {
    console.warn('[gitlog] API failed, preserving existing SVGs:', err.message);
    if (fs.existsSync(path.join(assetsDir, 'gitlog-dark.svg'))) return;
  }

  if (commits.length === 0 && fs.existsSync(path.join(assetsDir, 'gitlog-dark.svg'))) {
    console.log('[gitlog] No commits fetched, preserving existing SVGs.');
    return;
  }

  fs.mkdirSync(assetsDir, { recursive: true });
  const darkSvg = renderGitlogSvg(themes.dark, config, commits);
  const lightSvg = renderGitlogSvg(themes.light, config, commits);

  fs.writeFileSync(path.join(assetsDir, 'gitlog-dark.svg'), darkSvg, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'gitlog-light.svg'), lightSvg, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'gitlog.svg'), darkSvg, 'utf8');
  console.log('✓ Generated assets/gitlog-{dark,light}.svg');
}

main().catch(err => {
  console.error('[gitlog] Fatal:', err);
  process.exit(0);
});
