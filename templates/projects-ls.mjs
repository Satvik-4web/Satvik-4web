import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  escapeXml
} from './shared.mjs';

export function renderProjectsLsSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 312;

  const entries = [
    { perms: 'drwxr-xr-x', name: 'Nextime/',       note: 'Student OS · live timetable & attendance',     tag: 'LIVE',  tagColor: t.accentMint,       tagBg: t.accentMintDim },
    { perms: 'drwxr-xr-x', name: 'campus-verse/',  note: 'AR/VR digital kiosk · TIET ELC funded',        tag: 'LIVE',  tagColor: t.accentMint,       tagBg: t.accentMintDim },
    { perms: 'drwxr-xr-x', name: 'laravelapp/',    note: '5-role RBAC · Sanctum auth · Next.js + API',   tag: 'BUILT', tagColor: t.accentPeriwinkle, tagBg: t.accentPeriwinkleDim },
    { perms: 'drwxr-xr-x', name: 'dbms-project/',  note: 'Oracle · PL/SQL triggers · 3NF/BCNF schema',   tag: 'BUILT', tagColor: t.accentPeriwinkle, tagBg: t.accentPeriwinkleDim },
    { perms: 'drwxr-xr-x', name: 'banknote-ml/',   note: 'Classifier comparison on image features',      tag: 'BUILT', tagColor: t.accentAmber,      tagBg: t.accentAmberDim }
  ];

  const rowsSvg = entries.map((e, i) => {
    const y = 148 + i * 28;
    const isLive = e.tag === 'LIVE';
    return `
      <g>
        <text x="44" y="${y}" font-size="13" fill="${t.fgSubtle}">${e.perms}</text>
        <text x="150" y="${y}" font-size="13" font-weight="700" fill="${isLive ? t.accentMint : t.accentPeriwinkle}">${escapeXml(e.name)}</text>
        <text x="315" y="${y}" font-size="13" fill="${t.fgMuted}">${escapeXml(e.note)}</text>
        <rect x="976" y="${y - 14}" width="68" height="19" rx="4" fill="${e.tagBg}" stroke="${e.tagColor}" stroke-width="0.9"/>
        <text x="1010" y="${y - 1}" font-size="10" font-weight="700" fill="${e.tagColor}" text-anchor="middle">${e.tag}</text>
      </g>
    `;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Terminal pane listing featured projects with ls -la ~/projects">
  <title>ls -la ~/projects</title>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects',
    status: '2:projects*',
    statusColor: t.accentPeriwinkle,
    statusBg: t.accentPeriwinkleDim,
    statusBorder: t.accentPeriwinkle
  })}

  ${renderPrompt(44, 78, theme, 'ls -la ~/projects', { pathLabel: '~/projects', fontSize: 14.5, cursor: true })}

  <text x="44" y="114" font-size="12" fill="${t.fgSubtle}">total 5 featured  ·  also live: <tspan fill="${t.accentMint}">libraryos</tspan>, <tspan fill="${t.accentMint}">pixelrescue</tspan>  ·  recent: <tspan fill="${t.fgMuted}">rally, coframe, SceneNav-AI, OBE-CBE</tspan></text>
  <line x1="44" y1="124" x2="${W - 44}" y2="124" stroke="${t.borderSoft}" stroke-width="1"/>

  ${rowsSvg}
</svg>`;
}
