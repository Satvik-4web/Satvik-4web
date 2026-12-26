import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTagRow
} from './shared.mjs';

export function renderCardCampusVerseSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 440;

  const tags = [
    { label: 'AR / VR',   fg: t.accentMint,       bg: t.accentMintDim,       border: t.accentMint },
    { label: 'Web',       fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.accentPeriwinkle },
    { label: 'JavaScript',fg: t.accentAmber,      bg: t.accentAmberDim,      border: t.border },
    { label: 'TIET ELC',  fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border }
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="CampusVerse project card: AR/VR interactive digital kiosk and student web platform funded through TIET ELC. Conceptual animated illustration.">
  <title>CampusVerse — AR/VR Digital Kiosk</title>
  <desc>AR/VR interactive digital kiosk and student web platform, funded through TIET's Experiential Learning Centre (ELC). Live at campus-verse-puce.vercel.app.</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .ar-spin { transform-origin: 0px 0px; animation: arSpin 12s linear infinite; }
      .scan    { animation: scanMove 4.5s ease-in-out infinite alternate; }
    }
    @keyframes arSpin {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes scanMove {
      from { transform: translateY(-52px); opacity: 0.35; }
      to   { transform: translateY(52px); opacity: 0.9; }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects/campus-verse',
    status: 'LIVE',
    statusColor: t.accentMint,
    statusBg: t.accentMintDim,
    statusBorder: t.accentMint,
    showLiveDot: true
  })}

  ${renderPrompt(42, 76, theme, 'cat campus-verse/README.md', { pathLabel: '~/projects', fontSize: 14, cursor: false })}

  <text x="42" y="128" font-size="24" font-weight="700" fill="${t.fg}">CampusVerse</text>
  <text x="42" y="156" font-size="13.5" fill="${t.accentMint}" font-weight="600">AR / VR digital kiosk  &amp;  student platform</text>

  <g font-size="13" fill="${t.fgMuted}">
    <text x="42" y="196"><tspan fill="${t.accentMint}">▸</tspan> Interactive AR / VR digital kiosk experience</text>
    <text x="42" y="222"><tspan fill="${t.accentMint}">▸</tspan> Companion web platform for students</text>
    <text x="42" y="248"><tspan fill="${t.accentMint}">▸</tspan> Funded through TIET’s ELC</text>
    <text x="42" y="274"><tspan fill="${t.accentMint}">▸</tspan> Live web deployment on Vercel</text>
  </g>

  ${renderTagRow(42, 330, tags, 8)}

  <line x1="596" y1="108" x2="596" y2="372" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <line x1="42" y1="384" x2="${W - 42}" y2="384" stroke="${t.borderSoft}" stroke-width="1"/>
  ${renderPrompt(42, 414, theme, 'open https://campus-verse-puce.vercel.app', { pathLabel: '~', fontSize: 12.5, cmdColor: t.accentMint, cursor: false })}

  <!-- Right panel: Isometric wireframe AR kiosk illustration -->
  <rect x="618" y="110" width="438" height="260" rx="10" fill="${t.surfaceSubtle}" stroke="${t.border}" stroke-width="1"/>
  <text x="636" y="136" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}">AR KIOSK FRAME  ·  ILLUSTRATION</text>
  <line x1="636" y1="148" x2="1038" y2="148" stroke="${t.borderSoft}" stroke-width="1"/>

  <!-- Centered wireframe scene -->
  <g transform="translate(837, 255)">
    <!-- Isometric kiosk base -->
    <polygon points="0,78 96,42 0,6 -96,42" fill="none" stroke="${t.border}" stroke-width="1.2"/>
    <polygon points="0,78 96,42 96,52 0,88" fill="none" stroke="${t.border}" stroke-width="1"/>
    <polygon points="0,78 -96,42 -96,52 0,88" fill="none" stroke="${t.border}" stroke-width="1"/>

    <!-- Rotating AR diamond frame -->
    <g class="ar-spin">
      <polygon points="0,-58 58,0 0,58 -58,0" fill="none" stroke="${t.accentPeriwinkle}" stroke-width="1.4" stroke-dasharray="6 4"/>
      <circle cx="0" cy="-58" r="3" fill="${t.accentMint}"/>
      <circle cx="58" cy="0" r="3" fill="${t.accentAmber}"/>
      <circle cx="0" cy="58" r="3" fill="${t.accentMint}"/>
      <circle cx="-58" cy="0" r="3" fill="${t.accentPeriwinkle}"/>
    </g>

    <!-- Corner reticle brackets -->
    <path d="M-74,-52 L-74,-66 L-60,-66 M60,-66 L74,-66 L74,-52 M74,52 L74,66 L60,66 M-60,66 L-74,66 L-74,52" fill="none" stroke="${t.accentMint}" stroke-width="1.6"/>

    <!-- Inner wireframe prism -->
    <polygon points="0,-32 30,-15 30,15 0,32 -30,15 -30,-15" fill="${t.accentPeriwinkleDim}" stroke="${t.accentPeriwinkle}" stroke-width="1.3"/>
    <line x1="0" y1="-32" x2="0" y2="32" stroke="${t.accentPeriwinkle}" stroke-width="0.9" opacity="0.7"/>
    <line x1="-30" y1="-15" x2="30" y2="15" stroke="${t.accentPeriwinkle}" stroke-width="0.9" opacity="0.5"/>
    <line x1="30" y1="-15" x2="-30" y2="15" stroke="${t.accentPeriwinkle}" stroke-width="0.9" opacity="0.5"/>

    <!-- Sweeping scanline -->
    <line x1="-70" y1="0" x2="70" y2="0" stroke="${t.accentMint}" stroke-width="1.4" class="scan"/>
  </g>
</svg>`;
}
