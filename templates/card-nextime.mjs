import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTagRow
} from './shared.mjs';

export function renderCardNextimeSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 440;

  const tags = [
    { label: 'Next.js 14', fg: t.accentMint,       bg: t.accentMintDim,       border: t.accentMint },
    { label: 'TypeScript', fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.accentPeriwinkle },
    { label: 'Supabase',   fg: t.accentMint,       bg: t.accentMintDim,       border: t.border },
    { label: 'Redis',      fg: t.accentAmber,      bg: t.accentAmberDim,      border: t.border },
    { label: 'Zustand',    fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border },
    { label: 'PWA',        fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border }
  ];

  // Timetable slot Y coordinates inside right panel
  const slotX = 636;
  const slotW = 396;
  const slots = [
    { label: 'SLOT 01', sub: 'Lecture',   y: 170 },
    { label: 'SLOT 02', sub: 'Lab',       y: 214 },
    { label: 'SLOT 03', sub: 'Free Slot', y: 258 },
    { label: 'SLOT 04', sub: 'Seminar',   y: 302 }
  ];

  const slotsSvg = slots.map((s, i) => `
    <g>
      <rect x="${slotX}" y="${s.y}" width="${slotW}" height="34" rx="6" fill="${t.surfaceElevated}" stroke="${t.border}" stroke-width="1"/>
      <rect x="${slotX}" y="${s.y}" width="4" height="34" rx="2" fill="${i === 1 ? t.accentMint : t.border}">
        ${i === 1 ? `<animate attributeName="fill" values="${t.accentAmber};${t.accentMint};${t.fgSubtle};${t.accentAmber}" dur="9s" repeatCount="indefinite"/>` : ''}
      </rect>
      <text x="${slotX + 16}" y="${s.y + 21}" font-size="11.5" font-weight="700" fill="${t.fg}">${s.label}</text>
      <text x="${slotX + 86}" y="${s.y + 21}" font-size="11.5" fill="${t.fgMuted}">${s.sub}</text>
      ${i === 1 ? `
        <text x="${slotX + slotW - 14}" y="${s.y + 21}" font-size="10.5" font-weight="700" fill="${t.accentAmber}" text-anchor="end">NEXT
          <animate attributeName="opacity" values="1;0;0;1" keyTimes="0;0.33;0.66;1" dur="9s" repeatCount="indefinite"/>
        </text>
        <text x="${slotX + slotW - 14}" y="${s.y + 21}" font-size="10.5" font-weight="700" fill="${t.accentMint}" text-anchor="end">● NOW
          <animate attributeName="opacity" values="0;1;0;0" keyTimes="0;0.33;0.66;1" dur="9s" repeatCount="indefinite"/>
        </text>
        <text x="${slotX + slotW - 14}" y="${s.y + 21}" font-size="10.5" font-weight="700" fill="${t.fgSubtle}" text-anchor="end">DONE
          <animate attributeName="opacity" values="0;0;1;0" keyTimes="0;0.33;0.66;1" dur="9s" repeatCount="indefinite"/>
        </text>
      ` : `<text x="${slotX + slotW - 14}" y="${s.y + 21}" font-size="10" fill="${t.fgSubtle}" text-anchor="end">${i === 0 ? 'DONE' : 'UPCOMING'}</text>`}
    </g>
  `).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="NexTime project card: Student OS where the timetable drives live class detection, attendance tiers, and 45/10/20 Pomodoro focus mode. Conceptual animated illustration.">
  <title>NexTime — Student Operating System</title>
  <desc>Student OS built around a live timetable. Features current/next class and free-slot detection, attendance tracking (&lt;75% critical, 75-80% warning, &gt;80% safe), assignments, Pomodoro 45/10/20, CGPA forecast, friend timetable view, realtime community, and installable PWA.</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .now-sweep { animation: nowSweep 9s ease-in-out infinite; }
      .ring-fill { animation: ringFill 6s ease-in-out infinite alternate; }
      .pomo-arc  { animation: pomoTick 10s linear infinite; }
    }
    @keyframes nowSweep {
      0%   { transform: translateY(0px); opacity: 0.7; }
      35%  { transform: translateY(58px); opacity: 1; }
      70%  { transform: translateY(112px); opacity: 1; }
      100% { transform: translateY(162px); opacity: 0.6; }
    }
    @keyframes ringFill {
      from { stroke-dashoffset: 62; }
      to   { stroke-dashoffset: 18; }
    }
    @keyframes pomoTick {
      from { stroke-dashoffset: 94; }
      to   { stroke-dashoffset: 12; }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects/Nextime',
    status: 'LIVE',
    statusColor: t.accentMint,
    statusBg: t.accentMintDim,
    statusBorder: t.accentMint,
    showLiveDot: true
  })}

  <!-- Prompt -->
  ${renderPrompt(42, 76, theme, 'cat Nextime/README.md', { pathLabel: '~/projects', fontSize: 14, cursor: false })}

  <!-- Left column -->
  <text x="42" y="128" font-size="24" font-weight="700" fill="${t.fg}">NexTime</text>
  <text x="42" y="156" font-size="13.5" fill="${t.accentMint}" font-weight="600">Student OS — the timetable is the core</text>

  <g font-size="13" fill="${t.fgMuted}">
    <text x="42" y="196"><tspan fill="${t.accentMint}">▸</tspan> Live current / next class &amp; free-slot detection</text>
    <text x="42" y="222"><tspan fill="${t.accentMint}">▸</tspan> Attendance tiers: <tspan fill="${t.accentRose}">&lt;75%</tspan> · <tspan fill="${t.accentAmber}">75–80%</tspan> · <tspan fill="${t.accentMint}">&gt;80%</tspan></text>
    <text x="42" y="248"><tspan fill="${t.accentMint}">▸</tspan> Pomodoro study mode (45 / 10 / 20) &amp; CGPA forecast</text>
    <text x="42" y="274"><tspan fill="${t.accentMint}">▸</tspan> Friend timetable view &amp; realtime student community</text>
    <text x="42" y="300"><tspan fill="${t.accentMint}">▸</tspan> Assignments tracker &amp; installable PWA</text>
  </g>

  ${renderTagRow(42, 330, tags, 8)}

  <!-- Divider -->
  <line x1="596" y1="108" x2="596" y2="372" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <!-- Bottom link bar -->
  <line x1="42" y1="384" x2="${W - 42}" y2="384" stroke="${t.borderSoft}" stroke-width="1"/>
  ${renderPrompt(42, 414, theme, 'open https://nextime-omega.vercel.app', { pathLabel: '~', fontSize: 12.5, cmdColor: t.accentMint, cursor: false })}

  <!-- Right panel: TUI Timetable micro-visual -->
  <rect x="618" y="110" width="438" height="260" rx="10" fill="${t.surfaceSubtle}" stroke="${t.border}" stroke-width="1"/>
  <text x="636" y="136" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}">TIMETABLE CORE  ·  ILLUSTRATION</text>
  <line x1="636" y1="148" x2="1038" y2="148" stroke="${t.borderSoft}" stroke-width="1"/>

  ${slotsSvg}

  <!-- Sweeping "now" hairline -->
  <g class="now-sweep">
    <line x1="${slotX - 4}" y1="176" x2="${slotX + slotW + 4}" y2="176" stroke="${t.accentMint}" stroke-width="1.5"/>
    <circle cx="${slotX - 6}" cy="176" r="3" fill="${t.accentMint}"/>
  </g>

  <!-- Mini rings footer inside visual -->
  <g transform="translate(658, 353)">
    <circle cx="0" cy="0" r="11" fill="none" stroke="${t.border}" stroke-width="3"/>
    <circle cx="0" cy="0" r="11" fill="none" stroke="${t.accentMint}" stroke-width="3" stroke-linecap="round" stroke-dasharray="69" stroke-dashoffset="18" transform="rotate(-90)" class="ring-fill"/>
    <text x="20" y="4" font-size="10.5" fill="${t.fgMuted}">attendance · <tspan fill="${t.accentMint}" font-weight="700">safe tier</tspan></text>
  </g>
  <g transform="translate(888, 353)">
    <circle cx="0" cy="0" r="11" fill="none" stroke="${t.border}" stroke-width="3"/>
    <circle cx="0" cy="0" r="11" fill="none" stroke="${t.accentAmber}" stroke-width="3" stroke-linecap="round" stroke-dasharray="69" stroke-dashoffset="24" transform="rotate(-90)" class="pomo-arc"/>
    <text x="20" y="4" font-size="10.5" fill="${t.fgMuted}">focus · <tspan fill="${t.accentAmber}" font-weight="700">45 / 10 / 20</tspan></text>
  </g>
</svg>`;
}
