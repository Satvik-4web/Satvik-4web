import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTagRow
} from './shared.mjs';

export function renderCardStudentManagementSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 440;

  const tags = [
    { label: 'Laravel',    fg: t.accentMint,       bg: t.accentMintDim,       border: t.accentMint },
    { label: 'PHP',        fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.accentPeriwinkle },
    { label: 'SQLite',     fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border },
    { label: 'Next.js',    fg: t.accentMint,       bg: t.accentMintDim,       border: t.border },
    { label: 'TypeScript', fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.border },
    { label: 'Tailwind',   fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border }
  ];

  const roles = ['ADMIN', 'PRINCIPAL', 'HOD', 'FACULTY', 'STUDENT'];
  const activeIdx = 3; // Faculty highlighted conceptually

  const roleRows = roles.map((role, i) => {
    const y = 166 + i * 38;
    const isMatch = i === activeIdx;
    return `
      <g>
        <line x1="696" y1="252" x2="778" y2="${y + 14}" stroke="${isMatch ? t.accentMint : t.border}" stroke-width="${isMatch ? '1.6' : '1'}" stroke-dasharray="${isMatch ? 'none' : '3 3'}"/>
        <rect x="778" y="${y}" width="256" height="28" rx="6" fill="${isMatch ? t.accentMintDim : t.surfaceElevated}" stroke="${isMatch ? t.accentMint : t.border}" stroke-width="${isMatch ? '1.3' : '1'}"/>
        <text x="794" y="${y + 18}" font-size="11.5" font-weight="700" fill="${isMatch ? t.accentMint : t.fgMuted}">0${i + 1}  ${role}</text>
        <text x="1020" y="${y + 18}" font-size="10.5" font-weight="700" fill="${isMatch ? t.accentMint : t.fgSubtle}" text-anchor="end">${isMatch ? '✓ 200 OK' : '✗ 403'}</text>
      </g>
    `;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Student Management System project card: Laravel REST API and Next.js frontend with Sanctum auth and 5-role RBAC. Conceptual animated illustration.">
  <title>Student Management System — 5-Role RBAC</title>
  <desc>Laravel REST API + Next.js frontend with Sanctum bearer-token auth, 5 roles (Admin, Principal, HOD, Faculty, Student), backend middleware, password-change token revocation, student CRUD API, and Postman collection.</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .pkt { animation: travel 4.2s ease-in-out infinite; }
    }
    @keyframes travel {
      0%   { opacity: 0; transform: translate(0px, 0px); }
      15%  { opacity: 1; }
      85%  { opacity: 1; transform: translate(82px, 42px); }
      100% { opacity: 0; transform: translate(82px, 42px); }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects/laravelapp',
    status: 'BUILT',
    statusColor: t.accentPeriwinkle,
    statusBg: t.accentPeriwinkleDim,
    statusBorder: t.accentPeriwinkle
  })}

  ${renderPrompt(42, 76, theme, 'cat laravelapp/README.md', { pathLabel: '~/projects', fontSize: 14, cursor: false })}

  <text x="42" y="128" font-size="24" font-weight="700" fill="${t.fg}">Student Management System</text>
  <text x="42" y="156" font-size="13.5" fill="${t.accentPeriwinkle}" font-weight="600">Laravel REST API  +  Next.js frontend</text>

  <g font-size="13" fill="${t.fgMuted}">
    <text x="42" y="196"><tspan fill="${t.accentMint}">▸</tspan> Sanctum bearer-token auth with middleware guards</text>
    <text x="42" y="222"><tspan fill="${t.accentMint}">▸</tspan> 5 role dashboards: Admin, Principal, HOD, Faculty, Student</text>
    <text x="42" y="248"><tspan fill="${t.accentMint}">▸</tspan> Change-password flow revokes active bearer tokens</text>
    <text x="42" y="274"><tspan fill="${t.accentMint}">▸</tspan> Full student CRUD API + included Postman collection</text>
  </g>

  ${renderTagRow(42, 330, tags, 8)}

  <line x1="596" y1="108" x2="596" y2="372" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <line x1="42" y1="384" x2="${W - 42}" y2="384" stroke="${t.borderSoft}" stroke-width="1"/>
  ${renderPrompt(42, 414, theme, 'github.com/Satvik-4web/laravelapp', { pathLabel: '~', fontSize: 12.5, cmdColor: t.accentPeriwinkle, cursor: false })}

  <!-- Right panel: RBAC Dispatcher illustration -->
  <rect x="618" y="110" width="438" height="260" rx="10" fill="${t.surfaceSubtle}" stroke="${t.border}" stroke-width="1"/>
  <text x="636" y="136" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}">RBAC TOKEN DISPATCHER  ·  ILLUSTRATION</text>
  <line x1="636" y1="148" x2="1038" y2="148" stroke="${t.borderSoft}" stroke-width="1"/>

  <!-- Login node -->
  <rect x="634" y="226" width="64" height="52" rx="8" fill="${t.surfaceElevated}" stroke="${t.accentAmber}" stroke-width="1.2"/>
  <text x="666" y="249" font-size="10.5" font-weight="700" fill="${t.accentAmber}" text-anchor="middle">LOGIN</text>
  <text x="666" y="264" font-size="9.5" fill="${t.fgMuted}" text-anchor="middle">token</text>

  ${roleRows}

  <!-- Travelling token packet -->
  <circle cx="696" cy="252" r="4.5" fill="${t.accentMint}" class="pkt"/>
</svg>`;
}
