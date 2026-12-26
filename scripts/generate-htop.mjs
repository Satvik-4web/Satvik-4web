import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { renderHtopSvg, DEFAULT_HTOP_DATA } from '../templates/htop.mjs';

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
  if (!isoDateStr) return 'RECENT';
  const now = new Date();
  const date = new Date(isoDateStr);
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'TODAY';
  if (diffDays === 1) return '1D AGO';
  if (diffDays < 30) return `${diffDays}D AGO`;
  const diffMonths = Math.floor(diffDays / 30);
  return `${diffMonths}MO AGO`;
}

async function fetchHtopTelemetry() {
  console.log(`[htop] Querying GitHub API for ${USERNAME}...`);

  const userRes = await fetch(`https://api.github.com/users/${USERNAME}`, { headers });
  if (!userRes.ok) throw new Error(`User API error: ${userRes.status}`);
  const userData = await userRes.json();
  const repoCount = userData.public_repos ?? 0;

  const reposRes = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed&type=public`, { headers });
  if (!reposRes.ok) throw new Error(`Repos API error: ${reposRes.status}`);
  const repos = await reposRes.json();
  const publicNonForks = Array.isArray(repos) ? repos.filter(r => !r.fork && !r.private) : [];

  const topRepo = publicNonForks[0];
  const lastPushed = topRepo
    ? { name: topRepo.name, timeAgo: formatRelativeTime(topRepo.pushed_at) }
    : DEFAULT_HTOP_DATA.lastPushed;

  const recentRepos = publicNonForks
    .filter(r => r.name !== USERNAME)
    .slice(0, 6)
    .map(r => ({
      name: r.name,
      language: r.language || '—',
      live: Boolean(r.homepage && r.homepage.trim().length > 0),
      timeAgo: formatRelativeTime(r.pushed_at)
    }));

  // Aggregate language bytes across public non-fork repos
  const langTotals = {};
  for (const repo of publicNonForks) {
    if (repo.name === USERNAME) continue;
    try {
      const lRes = await fetch(repo.languages_url, { headers });
      if (lRes.ok) {
        const langData = await lRes.json();
        for (const [lang, bytes] of Object.entries(langData)) {
          const key = lang === 'Blade' || lang === 'PHP' ? 'PHP/Blade' : lang;
          langTotals[key] = (langTotals[key] || 0) + bytes;
        }
      }
    } catch {
      // skip individual repo failures
    }
  }

  const totalBytes = Object.values(langTotals).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      percent: Math.round((bytes / totalBytes) * 1000) / 10
    }));

  // Count commits in last 30 days across recently pushed public repos
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sinceIso = thirtyDaysAgo.toISOString();
  let commits30d = 0;

  const activeRepos = publicNonForks.filter(r => new Date(r.pushed_at) >= thirtyDaysAgo && r.name !== USERNAME);
  for (const repo of activeRepos.slice(0, 15)) {
    try {
      const cRes = await fetch(`https://api.github.com/repos/${USERNAME}/${repo.name}/commits?author=${USERNAME}&since=${encodeURIComponent(sinceIso)}&per_page=100`, { headers });
      if (cRes.ok) {
        const list = await cRes.json();
        if (Array.isArray(list)) commits30d += list.length;
      }
    } catch {
      // skip
    }
  }

  return {
    repoCount,
    commits30d,
    lastPushed,
    languages: languages.length > 0 ? languages : DEFAULT_HTOP_DATA.languages,
    recentRepos
  };
}

async function main() {
  const configPath = path.join(rootDir, 'theme.config.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const { themes } = config;

  let htopData;
  try {
    htopData = await fetchHtopTelemetry();
    console.log(`[htop] Repos: ${htopData.repoCount} | Commits(30d): ${htopData.commits30d} | Last: ${htopData.lastPushed.name} (${htopData.lastPushed.timeAgo})`);
  } catch (err) {
    console.warn('[htop] API failed, preserving existing SVGs:', err.message);
    if (fs.existsSync(path.join(assetsDir, 'htop-dark.svg'))) return;
    htopData = DEFAULT_HTOP_DATA;
  }

  fs.mkdirSync(assetsDir, { recursive: true });
  const darkSvg = renderHtopSvg(themes.dark, config, htopData);
  const lightSvg = renderHtopSvg(themes.light, config, htopData);

  fs.writeFileSync(path.join(assetsDir, 'htop-dark.svg'), darkSvg, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'htop-light.svg'), lightSvg, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'htop.svg'), darkSvg, 'utf8');
  console.log('✓ Generated assets/htop-{dark,light}.svg');
}

main().catch(err => {
  console.error('[htop] Fatal:', err);
  process.exit(0);
});
