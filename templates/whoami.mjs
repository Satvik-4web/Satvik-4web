import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTmuxBar
} from './shared.mjs';

const PIXEL_LETTERS = {
  S: [
    '01111',
    '10000',
    '01110',
    '00001',
    '11110'
  ],
  A: [
    '01110',
    '10001',
    '11111',
    '10001',
    '10001'
  ],
  T: [
    '11111',
    '00100',
    '00100',
    '00100',
    '00100'
  ],
  V: [
    '10001',
    '10001',
    '10001',
    '01010',
    '00100'
  ],
  I: [
    '11111',
    '00100',
    '00100',
    '00100',
    '11111'
  ],
  K: [
    '10001',
    '10010',
    '11100',
    '10010',
    '10001'
  ]
};

function renderPixelWordmark(word, startX, startY, cell = 11, gap = 2, letterGap = 14) {
  const rects = [];
  let cursorX = startX;
  for (const ch of word) {
    const grid = PIXEL_LETTERS[ch];
    if (!grid) continue;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === '1') {
          const rx = cursorX + c * (cell + gap);
          const ry = startY + r * (cell + gap);
          rects.push(`<rect x="${rx}" y="${ry}" width="${cell}" height="${cell}" rx="2.5"/>`);
        }
      }
    }
    cursorX += grid[0].length * (cell + gap) + letterGap;
  }
  return rects.join('');
}

export function renderWhoamiSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 490;

  const wordmark = renderPixelWordmark('SATVIK', 48, 128, 11, 2, 13);

  const infoRows = [
    { k: 'name',     v: 'Satvik (Satvik-4web)',                 vc: t.fg,               bold: true },
    { k: 'uni',      v: 'Thapar Institute (TIET), Patiala',     vc: t.fg },
    { k: 'degree',   v: 'Computer Engineering · 2028',          vc: t.accentAmber },
    { k: 'role',     v: 'Co-founder &amp; CTO · dev agency',    vc: t.fg },
    { k: 'building', v: 'full-stack products &amp; AI tools',   vc: t.fg },
    { k: 'learning', v: 'LLM APIs · RAG · vector search',       vc: t.accentPeriwinkle },
    { k: 'motto',    v: 'BUILD → BREAK → LEARN → REBUILD',      vc: t.accentMint,       bold: true }
  ];

  const rowsSvg = infoRows.map((row, idx) => {
    const y = 178 + idx * 31;
    const delay = (idx * 0.08).toFixed(2);
    return `
      <g class="row-in" style="animation-delay:${delay}s">
        <text x="560" y="${y}" font-size="14" font-weight="700" fill="${t.accentMint}">${row.k}</text>
        <text x="646" y="${y}" font-size="14" fill="${t.fgSubtle}">│</text>
        <text x="664" y="${y}" font-size="14" font-weight="${row.bold ? '700' : '500'}" fill="${row.vc}">${row.v}</text>
      </g>
    `;
  }).join('');

  const palette = [
    t.bg, t.border, t.accentMint, t.accentPeriwinkle,
    t.accentAmber, t.accentRose, t.fgMuted, t.fg
  ];
  const swatches = palette.map((c, i) => `
    <rect x="${560 + i * 38}" y="400" width="28" height="14" rx="3" fill="${c}" stroke="${t.border}" stroke-width="0.8"/>
  `).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Terminal session hero: whoami, neofetch-style summary of Satvik — Computer Engineering student at TIET (2028), co-founder and CTO of a dev agency.">
  <title>Satvik-4web — whoami</title>
  <desc>Satvik (Satvik-4web) | Computer Engineering, TIET Patiala, Class of 2028 | Co-founder &amp; CTO, dev agency | Building full-stack products &amp; AI tools | BUILD → BREAK → LEARN → REBUILD</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .row-in { animation: subtleFade 0.6s ease-out both; }
      .wm-sheen { animation: sheen 7s ease-in-out infinite; }
    }
    @keyframes subtleFade {
      from { opacity: 0.45; transform: translateX(-4px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes sheen {
      0%, 100% { opacity: 0.92; }
      50%      { opacity: 1; }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/whoami  —  satvik@tiet',
    status: 'session active',
    statusColor: t.accentMint,
    statusBg: t.accentMintDim,
    statusBorder: t.accentMint,
    showLiveDot: true
  })}

  <!-- Prompt -->
  ${renderPrompt(44, 80, theme, 'whoami --pretty', { fontSize: 15, cursor: true })}

  <!-- Subtle pane divider -->
  <line x1="528" y1="114" x2="528" y2="424" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <!-- Left panel: crisp geometric wordmark + metadata -->
  <g fill="url(#wordmarkGrad)" class="wm-sheen">
    ${wordmark}
  </g>
  <text x="48" y="232" font-size="13.5" font-weight="600" fill="${t.fgMuted}">full-stack products  ·  moving into AI engineering</text>

  <!-- Subtle divider -->
  <line x1="48" y1="262" x2="486" y2="262" stroke="${t.border}" stroke-width="1"/>

  <!-- Mini system specs -->
  <g font-size="12.5">
    <text x="48" y="294"><tspan fill="${t.accentPeriwinkle}" font-weight="700">host</tspan><tspan fill="${t.fgSubtle}">    </tspan><tspan fill="${t.fg}">Thapar Institute (TIET), Patiala</tspan></text>
    <text x="48" y="320"><tspan fill="${t.accentPeriwinkle}" font-weight="700">class</tspan><tspan fill="${t.fgSubtle}">   </tspan><tspan fill="${t.fg}">B.E. Computer Engineering · 2028</tspan></text>
    <text x="48" y="346"><tspan fill="${t.accentPeriwinkle}" font-weight="700">shell</tspan><tspan fill="${t.fgSubtle}">   </tspan><tspan fill="${t.fg}">tmux 3.4 · custom theme</tspan></text>
    <text x="48" y="372"><tspan fill="${t.accentPeriwinkle}" font-weight="700">github</tspan><tspan fill="${t.fgSubtle}">  </tspan><tspan fill="${t.accentMint}">github.com/Satvik-4web</tspan></text>
  </g>

  <!-- Right panel: neofetch block -->
  <text x="560" y="136" font-size="15" font-weight="700">
    <tspan fill="${t.accentMint}">satvik</tspan><tspan fill="${t.fgSubtle}">@</tspan><tspan fill="${t.accentPeriwinkle}">tiet</tspan>
  </text>
  <line x1="560" y1="150" x2="1044" y2="150" stroke="${t.border}" stroke-width="1"/>

  ${rowsSvg}

  <!-- Color swatches -->
  <g>${swatches}</g>
  <text x="880" y="411" font-size="10.5" fill="${t.fgSubtle}">palette · ${t.name}</text>

  <!-- Tmux bottom status bar -->
  ${renderTmuxBar(W, H, theme, 1, 'TIET · Patiala · 2028')}
</svg>`;
}
