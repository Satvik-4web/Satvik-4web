import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTmuxBar
} from './shared.mjs';

export function renderExitSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 228;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Terminal footer pane: BUILD → BREAK → LEARN → REBUILD with active prompt.">
  <title>Terminal Session — Exit</title>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}

  ${renderPaneChrome(W, H, theme, {
    title: '~/session',
    status: 'session active',
    statusColor: t.accentMint,
    statusBg: t.accentMintDim,
    statusBorder: t.accentMint,
    showLiveDot: true
  })}

  ${renderPrompt(44, 78, theme, 'echo "BUILD → BREAK → LEARN → REBUILD"', { fontSize: 14, cursor: false })}

  <text x="44" y="122" font-size="22" font-weight="700" letter-spacing="1.2">
    <tspan fill="${t.accentMint}">BUILD</tspan>
    <tspan fill="${t.fgSubtle}"> → </tspan>
    <tspan fill="${t.accentRose}">BREAK</tspan>
    <tspan fill="${t.fgSubtle}"> → </tspan>
    <tspan fill="${t.accentPeriwinkle}">LEARN</tspan>
    <tspan fill="${t.fgSubtle}"> → </tspan>
    <tspan fill="${t.accentAmber}">REBUILD</tspan>
  </text>

  ${renderPrompt(44, 162, theme, '', { fontSize: 14.5, cursor: true })}

  ${renderTmuxBar(W, H, theme, 4, 'Satvik-4web · session active')}
</svg>`;
}
