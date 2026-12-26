import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTagRow
} from './shared.mjs';

export function renderCardBanknoteSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 440;

  const tags = [
    { label: 'Python',       fg: t.accentMint,       bg: t.accentMintDim,       border: t.accentMint },
    { label: 'scikit-learn', fg: t.accentAmber,      bg: t.accentAmberDim,      border: t.accentAmber },
    { label: 'NumPy',        fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.border },
    { label: 'Pandas',       fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border }
  ];

  // Deterministic illustration clusters (no claimed real dataset coordinates or accuracy)
  const genuinePts = [
    [685, 224], [705, 198], [728, 236], [716, 266], [748, 212],
    [762, 248], [696, 282], [736, 290], [774, 200], [755, 274]
  ];
  const forgedPts = [
    [892, 196], [924, 218], [946, 192], [908, 250], [938, 272],
    [966, 234], [984, 208], [954, 292], [918, 290], [992, 262]
  ];

  const dotsSvg = [
    ...genuinePts.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${t.accentMint}" opacity="0.88"/>`),
    ...forgedPts.map(([cx, cy]) => `<polygon points="${cx},${cy - 5} ${cx + 5},${cy + 4} ${cx - 5},${cy + 4}" fill="${t.accentRose}" opacity="0.88"/>`)
  ].join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Banknote Authentication project card: Python and scikit-learn comparison of classification algorithms. Conceptual animated illustration.">
  <title>Banknote Authentication — ML Classification</title>
  <desc>Compares multiple classification algorithms on statistical features extracted from banknote images using Python, scikit-learn, NumPy, and Pandas.</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .boundary { transform-origin: 836px 248px; animation: refine 7s ease-in-out infinite alternate; }
    }
    @keyframes refine {
      from { transform: rotate(-16deg); opacity: 0.55; }
      to   { transform: rotate(6deg); opacity: 1; }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects/banknote-ml',
    status: 'BUILT',
    statusColor: t.accentAmber,
    statusBg: t.accentAmberDim,
    statusBorder: t.accentAmber
  })}

  ${renderPrompt(42, 76, theme, 'cat banknote-ml/README.md', { pathLabel: '~/projects', fontSize: 14, cursor: false })}

  <text x="42" y="128" font-size="24" font-weight="700" fill="${t.fg}">Banknote Authentication</text>
  <text x="42" y="156" font-size="13.5" fill="${t.accentAmber}" font-weight="600">Classification algorithm comparison</text>

  <g font-size="13" fill="${t.fgMuted}">
    <text x="42" y="196"><tspan fill="${t.accentMint}">▸</tspan> Benchmarks multiple ML classification models</text>
    <text x="42" y="222"><tspan fill="${t.accentMint}">▸</tspan> Uses statistical features from banknote images</text>
    <text x="42" y="248"><tspan fill="${t.accentMint}">▸</tspan> Compares models to identify the best performer</text>
    <text x="42" y="274"><tspan fill="${t.accentMint}">▸</tspan> Implemented with scikit-learn, NumPy &amp; Pandas</text>
  </g>

  ${renderTagRow(42, 330, tags, 8)}

  <line x1="596" y1="108" x2="596" y2="372" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <line x1="42" y1="384" x2="${W - 42}" y2="384" stroke="${t.borderSoft}" stroke-width="1"/>
  ${renderPrompt(42, 414, theme, 'github.com/Satvik-4web/banknote-authentication-machine-learning', { pathLabel: '~', fontSize: 11.5, cmdColor: t.accentAmber, cursor: false })}

  <!-- Right panel: Scatter cluster + refining decision boundary -->
  <rect x="618" y="110" width="438" height="260" rx="10" fill="${t.surfaceSubtle}" stroke="${t.border}" stroke-width="1"/>
  <text x="636" y="136" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}">MODEL COMPARISON  ·  ILLUSTRATION</text>
  <line x1="636" y1="148" x2="1038" y2="148" stroke="${t.borderSoft}" stroke-width="1"/>

  <!-- Axes -->
  <line x1="660" y1="316" x2="1024" y2="316" stroke="${t.border}" stroke-width="1.2"/>
  <line x1="660" y1="170" x2="660" y2="316" stroke="${t.border}" stroke-width="1.2"/>

  <!-- Subtle gridlines -->
  <line x1="660" y1="220" x2="1024" y2="220" stroke="${t.gridLine}" stroke-width="1"/>
  <line x1="660" y1="268" x2="1024" y2="268" stroke="${t.gridLine}" stroke-width="1"/>

  <!-- Scatter points -->
  ${dotsSvg}

  <!-- Refining decision boundary -->
  <line x1="836" y1="168" x2="836" y2="314" stroke="${t.accentAmber}" stroke-width="1.8" stroke-dasharray="6 4" class="boundary"/>

  <!-- Legend -->
  <g font-size="10.5" fill="${t.fgMuted}">
    <circle cx="668" cy="344" r="4" fill="${t.accentMint}"/>
    <text x="678" y="348">genuine</text>
    <polygon points="750,340 755,348 745,348" fill="${t.accentRose}"/>
    <text x="762" y="348">forged</text>
    <line x1="830" y1="344" x2="852" y2="344" stroke="${t.accentAmber}" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="860" y="348">decision boundary</text>
  </g>
</svg>`;
}
