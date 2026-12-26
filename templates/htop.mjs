import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  escapeXml
} from './shared.mjs';

export const DEFAULT_HTOP_DATA = {
  repoCount: 25,
  commits30d: 0,
  lastPushed: { name: 'Satvik-4web', timeAgo: 'TODAY' },
  languages: [
    { name: 'Python', percent: 30.0 },
    { name: 'TypeScript', percent: 25.0 },
    { name: 'JavaScript', percent: 20.0 },
    { name: 'PHP / Blade', percent: 15.0 },
    { name: 'C++', percent: 10.0 }
  ],
  recentRepos: []
};

export function renderHtopSvg(theme, config, data = DEFAULT_HTOP_DATA) {
  const t = theme;
  const W = 1100;
  const H = 490;

  const languages = (data.languages && data.languages.length > 0 ? data.languages : DEFAULT_HTOP_DATA.languages).slice(0, 5);
  const repoCount = data.repoCount ?? DEFAULT_HTOP_DATA.repoCount;
  const commits30d = data.commits30d ?? 0;
  const lastPushed = data.lastPushed || DEFAULT_HTOP_DATA.lastPushed;
  const recentRepos = Array.isArray(data.recentRepos) ? data.recentRepos.slice(0, 6) : [];

  const barGrads = ['barMint', 'barPeriwinkle', 'barAmber', 'barRose', 'barMint'];
  const barColors = [t.accentMint, t.accentPeriwinkle, t.accentAmber, t.accentRose, t.accentMint];
  const barMaxW = 310;

  const langRows = languages.map((lang, i) => {
    const y = 148 + i * 31;
    const fillW = Math.max(8, Math.round((Math.min(100, lang.percent) / 100) * barMaxW));
    const grad = barGrads[i % barGrads.length];
    const col = barColors[i % barColors.length];
    return `
      <g>
        <text x="44" y="${y}" font-size="12.5" font-weight="600" fill="${t.fg}">${escapeXml(lang.name.slice(0, 12))}</text>
        <rect x="160" y="${y - 11}" width="${barMaxW}" height="12" rx="4" fill="${t.surfaceElevated}" stroke="${t.borderSoft}" stroke-width="1"/>
        <rect x="160" y="${y - 11}" width="${fillW}" height="12" rx="4" fill="url(#${grad})">
          <animate attributeName="opacity" values="0.65;1;0.65" dur="4.5s" begin="${(i * 0.4).toFixed(1)}s" repeatCount="indefinite"/>
        </rect>
        <text x="${160 + barMaxW + 14}" y="${y}" font-size="12" font-weight="700" fill="${col}">${lang.percent.toFixed(1)}%</text>
      </g>
    `;
  }).join('');

  const topLang = languages[0] ? `${languages[0].name}` : '—';
  const kpis = [
    { label: 'PUBLIC REPOS', value: String(repoCount),              color: t.accentMint,       x: 560, y: 122 },
    { label: 'COMMITS (30D)', value: String(commits30d),            color: t.accentAmber,      x: 816, y: 122 },
    { label: 'LAST PUSH',    value: lastPushed.timeAgo,             color: t.accentPeriwinkle, x: 560, y: 204 },
    { label: 'TOP LANGUAGE', value: topLang.slice(0, 12),           color: t.fg,               x: 816, y: 204 }
  ];

  const kpiSvg = kpis.map(k => `
    <g>
      <rect x="${k.x}" y="${k.y}" width="240" height="68" rx="8" fill="${t.surfaceElevated}" stroke="${t.border}" stroke-width="1"/>
      <text x="${k.x + 16}" y="${k.y + 24}" font-size="10.5" font-weight="600" fill="${t.fgSubtle}" letter-spacing="1">${escapeXml(k.label)}</text>
      <text x="${k.x + 16}" y="${k.y + 52}" font-size="22" font-weight="700" fill="${k.color}">${escapeXml(k.value)}</text>
    </g>
  `).join('');

  const repoRowsSvg = recentRepos.length > 0
    ? recentRepos.map((r, i) => {
        const y = 352 + i * 22;
        const isLive = Boolean(r.live);
        return `
          <g>
            <text x="54" y="${y}" font-size="12" font-weight="600" fill="${isLive ? t.accentMint : t.fg}">${escapeXml(r.name.slice(0, 34))}</text>
            <text x="410" y="${y}" font-size="12" fill="${t.accentPeriwinkle}">${escapeXml(r.language || '—')}</text>
            <text x="640" y="${y}" font-size="11" font-weight="700" fill="${isLive ? t.accentMint : t.fgSubtle}">${isLive ? 'LIVE' : 'PUBLIC'}</text>
            <text x="1044" y="${y}" font-size="11.5" fill="${t.fgMuted}" text-anchor="end">${escapeXml(r.timeAgo)}</text>
          </g>
        `;
      }).join('')
    : `<text x="54" y="362" font-size="12" fill="${t.fgMuted}">Waiting for nightly GitHub Action refresh...</text>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="htop-style system monitor showing Satvik-4web public repository count (${repoCount}), commits in the last 30 days (${commits30d}), language breakdown by bytes, and recently pushed repositories.">
  <title>System Monitor — htop</title>
  <desc>Generated from GitHub API public data: ${repoCount} public repos, ${commits30d} commits in the last 30 days, last pushed ${escapeXml(lastPushed.name)} (${escapeXml(lastPushed.timeAgo)}).</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .bar-grow { animation: barGrow 0.9s ease-out both; }
    }
    @keyframes barGrow {
      from { transform: scaleX(0.15); }
      to   { transform: scaleX(1); }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/system/htop  —  live GitHub API',
    status: '3:system*',
    statusColor: t.accentAmber,
    statusBg: t.accentAmberDim,
    statusBorder: t.accentAmber
  })}

  ${renderPrompt(44, 78, theme, 'htop --source=github-api', { pathLabel: '~/system', fontSize: 14, cursor: false })}

  <!-- Languages section header -->
  <text x="44" y="118" font-size="11" font-weight="700" fill="${t.accentMint}" letter-spacing="1">LANGUAGES BY BYTES (PUBLIC REPOS)</text>
  ${langRows}

  <!-- KPI Cards -->
  ${kpiSvg}

  <!-- Active repos table -->
  <rect x="44" y="302" width="1012" height="26" rx="5" fill="${t.accentMint}"/>
  <text x="54" y="319" font-size="11" font-weight="700" fill="${t.bg}">REPOSITORY</text>
  <text x="410" y="319" font-size="11" font-weight="700" fill="${t.bg}">PRIMARY LANG</text>
  <text x="640" y="319" font-size="11" font-weight="700" fill="${t.bg}">STATUS</text>
  <text x="1044" y="319" font-size="11" font-weight="700" fill="${t.bg}" text-anchor="end">LAST PUSH</text>

  ${repoRowsSvg}
</svg>`;
}
