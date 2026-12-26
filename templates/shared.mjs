export const MONO_FONT = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderTerminalDefs(theme, idPrefix = '') {
  const t = theme;
  return `
    <linearGradient id="${idPrefix}wordmarkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentMint}"/>
      <stop offset="55%" stop-color="${t.accentPeriwinkle}"/>
      <stop offset="100%" stop-color="${t.accentAmber}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}accentLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentMint}" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="${t.accentPeriwinkle}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${t.accentMint}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${idPrefix}barMint" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentMint}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${t.accentMint}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}barAmber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentAmber}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${t.accentAmber}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}barPeriwinkle" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentPeriwinkle}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${t.accentPeriwinkle}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}barRose" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accentRose}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${t.accentRose}"/>
    </linearGradient>
    <pattern id="${idPrefix}scanlines" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="1" fill="#000000" opacity="${t.scanlineOpacity}"/>
    </pattern>
    <radialGradient id="${idPrefix}paneGlow" cx="12%" cy="0%" r="65%">
      <stop offset="0%" stop-color="${t.accentMint}" stop-opacity="${t.name === 'dark' ? '0.07' : '0.04'}"/>
      <stop offset="100%" stop-color="${t.surface}" stop-opacity="0"/>
    </radialGradient>
  `;
}

export function renderBaseStyles(theme) {
  return `
    <style>
      text { font-family: ${MONO_FONT}; }
      .b { font-weight: 700; }
      .m { font-weight: 500; }
      @media (prefers-reduced-motion: no-preference) {
        .blink { animation: blink 1.1s step-end infinite; }
        .pulse { animation: pulse 2.8s ease-in-out infinite; }
        .glow-ring { animation: glowRing 6s ease-in-out infinite alternate; }
      }
      @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
      @keyframes glowRing { 0% { stroke-opacity: 0.25; } 100% { stroke-opacity: 0.72; } }
    </style>
  `;
}

export function renderPaneChrome(width, height, theme, options = {}) {
  const t = theme;
  const {
    title = '~/terminal',
    status = 'tmux 3.4',
    statusColor = t.fgMuted,
    statusBg = null,
    statusBorder = null,
    isActive = true,
    titleBarHeight = 38,
    idPrefix = '',
    showLiveDot = false
  } = options;

  const chipW = Math.max(82, status.length * 7.6 + (showLiveDot ? 30 : 22));
  const chipX = width - chipW - 18;
  const activeBorder = isActive
    ? `<rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="12" fill="none" stroke="${t.borderActive}" stroke-opacity="0.38" stroke-width="1.2" class="glow-ring"/>`
    : '';

  return `
    <!-- Pane Surface -->
    <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="${t.surface}" stroke="${t.border}" stroke-width="1"/>
    <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="url(#${idPrefix}paneGlow)"/>
    ${activeBorder}

    <!-- Subtle top highlight line -->
    <line x1="14" y1="1.2" x2="${width - 14}" y2="1.2" stroke="url(#${idPrefix}accentLine)" stroke-width="1"/>

    <!-- Title bar -->
    <path d="M 1 12 Q 1 1 12 1 L ${width - 12} 1 Q ${width - 1} 1 ${width - 1} 12 L ${width - 1} ${titleBarHeight} L 1 ${titleBarHeight} Z" fill="${t.surfaceSubtle}"/>
    <line x1="1" y1="${titleBarHeight}" x2="${width - 1}" y2="${titleBarHeight}" stroke="${t.border}" stroke-width="1"/>

    <!-- Muted window controls -->
    <circle cx="22" cy="19.5" r="4.5" fill="${t.trafficDotsActive}"/>
    <circle cx="37" cy="19.5" r="4.5" fill="${t.trafficDots}"/>
    <circle cx="52" cy="19.5" r="4.5" fill="${t.trafficDots}"/>

    <!-- Breadcrumb title -->
    <text x="74" y="24" font-size="12.5" font-weight="600" fill="${t.fgMuted}">${escapeXml(title)}</text>

    <!-- Status chip -->
    <rect x="${chipX}" y="9" width="${chipW}" height="21" rx="5" fill="${statusBg || t.surfaceElevated}" stroke="${statusBorder || t.border}" stroke-width="1"/>
    ${showLiveDot ? `<circle cx="${chipX + 12}" cy="19.5" r="3" fill="${statusColor}" class="pulse"/>` : ''}
    <text x="${chipX + chipW / 2 + (showLiveDot ? 5 : 0)}" y="23.5" font-size="11" font-weight="600" fill="${statusColor}" text-anchor="middle">${escapeXml(status)}</text>

    <!-- Scanline texture -->
    <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="11" fill="url(#${idPrefix}scanlines)" pointer-events="none"/>
  `;
}

export function renderPrompt(x, y, theme, cmd = '', options = {}) {
  const t = theme;
  const {
    pathLabel = '~',
    fontSize = 14.5,
    cursor = true,
    cmdColor = t.fg
  } = options;

  const prefixText = `satvik@tiet:${pathLabel} ❯ `;
  const charW = fontSize * 0.602;
  const cmdX = x + prefixText.length * charW;
  const cursorX = cmdX + cmd.length * charW + 3;

  return `
    <g>
      <text x="${x}" y="${y}" font-size="${fontSize}" font-weight="700">
        <tspan fill="${t.accentPeriwinkle}">satvik@tiet</tspan><tspan fill="${t.fgMuted}" font-weight="400">:</tspan><tspan fill="${t.accentMint}">${escapeXml(pathLabel)}</tspan><tspan fill="${t.accentMint}"> ❯ </tspan><tspan fill="${cmdColor}" font-weight="600">${escapeXml(cmd)}</tspan>
      </text>
      ${cursor ? `<rect x="${cursorX.toFixed(1)}" y="${(y - fontSize * 0.84).toFixed(1)}" width="${(fontSize * 0.52).toFixed(1)}" height="${(fontSize * 1.05).toFixed(1)}" rx="1.5" fill="${t.accentMint}" class="blink"/>` : ''}
    </g>
  `;
}

export function renderTag(x, y, label, fg, bg, border, fontSize = 11) {
  const w = Math.max(44, label.length * fontSize * 0.63 + 18);
  return {
    width: w,
    svg: `
      <g>
        <rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="24" rx="5" fill="${bg}" stroke="${border}" stroke-width="1"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${y + 16}" font-size="${fontSize}" font-weight="600" fill="${fg}" text-anchor="middle">${escapeXml(label)}</text>
      </g>
    `
  };
}

export function renderTagRow(x, y, tags, gap = 8) {
  let curX = x;
  let out = '';
  for (const tag of tags) {
    const t = renderTag(curX, y, tag.label, tag.fg, tag.bg, tag.border, tag.fontSize || 11);
    out += t.svg;
    curX += t.width + gap;
  }
  return out;
}

export function renderTmuxBar(width, height, theme, activeTab = 1, rightText = 'TIET · COE · 2028') {
  const t = theme;
  const barH = 38;
  const y0 = height - barH;
  const textY = y0 + 23.5;

  const tabs = [
    { id: 1, label: '1:whoami' },
    { id: 2, label: '2:projects' },
    { id: 3, label: '3:system' },
    { id: 4, label: '4:log' }
  ];

  const tabsSvg = tabs.map((tab, i) => {
    const isAct = tab.id === activeTab;
    const tx = 180 + i * 108;
    const textLabel = isAct ? `${tab.label}*` : tab.label;
    return isAct
      ? `<rect x="${tx - 8}" y="${y0 + 7}" width="96" height="24" rx="4" fill="${t.surfaceElevated}" stroke="${t.border}" stroke-width="1"/>
         <text x="${tx + 40}" y="${textY}" font-size="11.5" font-weight="700" fill="${t.accentMint}" text-anchor="middle">${textLabel}</text>`
      : `<text x="${tx + 40}" y="${textY}" font-size="11.5" font-weight="500" fill="${t.fgMuted}" text-anchor="middle">${textLabel}</text>`;
  }).join('');

  return `
    <g>
      <path d="M 1 ${y0} L ${width - 1} ${y0} L ${width - 1} ${height - 12} Q ${width - 1} ${height - 1} ${width - 12} ${height - 1} L 12 ${height - 1} Q 1 ${height - 1} 1 ${height - 12} Z" fill="${t.statusBarBg}"/>
      <line x1="1" y1="${y0}" x2="${width - 1}" y2="${y0}" stroke="${t.border}" stroke-width="1"/>

      <!-- Session badge -->
      <rect x="14" y="${y0 + 7}" width="140" height="24" rx="4" fill="${t.accentMint}"/>
      <text x="84" y="${textY}" font-size="11.5" font-weight="700" fill="${t.bg}" text-anchor="middle">[0] satvik-4web</text>

      <!-- Window tabs -->
      ${tabsSvg}

      <!-- Right status -->
      <text x="${width - 20}" y="${textY}" font-size="11.5" font-weight="600" fill="${t.accentPeriwinkle}" text-anchor="end">${escapeXml(rightText)}</text>
    </g>
  `;
}
