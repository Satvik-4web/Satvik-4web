import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  escapeXml
} from './shared.mjs';

export const DEFAULT_COMMITS = [];

export function renderGitlogSvg(theme, config, commits = DEFAULT_COMMITS) {
  const t = theme;
  const W = 1100;
  const H = 372;

  const list = Array.isArray(commits) ? commits.slice(0, 8) : [];

  const rowsSvg = list.length > 0
    ? list.map((c, idx) => {
        const y = 132 + idx * 29;
        const graphCol = t[c.graphColor] || t.accentMint;
        const msgRaw = c.message || 'update';
        const msg = msgRaw.length > 56 ? `${msgRaw.slice(0, 55)}…` : msgRaw;
        const repoRaw = c.repo || 'repo';
        const repo = repoRaw.length > 21 ? `${repoRaw.slice(0, 20)}…` : repoRaw;
        return `
          <g>
            <text x="44" y="${y}" font-size="13" font-weight="700" fill="${graphCol}">${escapeXml(c.graph || '* ')}</text>
            <text x="66" y="${y}" font-size="12.5" font-weight="700" fill="${t.accentAmber}">${escapeXml(c.hash)}</text>
            <text x="142" y="${y}" font-size="12" font-weight="600" fill="${t.accentPeriwinkle}">${escapeXml(repo)}</text>
            <text x="336" y="${y}" font-size="12.5" fill="${t.fg}">${escapeXml(msg)}</text>
            <text x="1056" y="${y}" font-size="11.5" fill="${t.fgSubtle}" text-anchor="end">${escapeXml(c.time)}</text>
          </g>
        `;
      }).join('')
    : `<text x="44" y="160" font-size="13" fill="${t.fgMuted}">No recent public commits loaded yet — run update-profile Action.</text>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Terminal pane: git log showing recent public commits from Satvik-4web repositories.">
  <title>Git Log — Recent Public Commits</title>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}

  ${renderPaneChrome(W, H, theme, {
    title: '~/activity  —  git log --graph',
    status: '4:log*',
    statusColor: t.accentPeriwinkle,
    statusBg: t.accentPeriwinkleDim,
    statusBorder: t.accentPeriwinkle
  })}

  ${renderPrompt(44, 78, theme, 'git log --all --oneline --graph -n 8', { pathLabel: '~', fontSize: 14, cursor: false })}

  <line x1="44" y1="98" x2="${W - 44}" y2="98" stroke="${t.borderSoft}" stroke-width="1"/>
  <text x="44" y="110" font-size="0" fill="none">.</text>

  ${rowsSvg}
</svg>`;
}
