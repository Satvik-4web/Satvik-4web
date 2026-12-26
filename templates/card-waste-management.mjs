import {
  renderTerminalDefs,
  renderBaseStyles,
  renderPaneChrome,
  renderPrompt,
  renderTagRow
} from './shared.mjs';

export function renderCardWasteManagementSvg(theme) {
  const t = theme;
  const W = 1100;
  const H = 440;

  const tags = [
    { label: 'Oracle',     fg: t.accentAmber,      bg: t.accentAmberDim,      border: t.accentAmber },
    { label: 'PL/SQL',     fg: t.accentMint,       bg: t.accentMintDim,       border: t.accentMint },
    { label: 'Node.js',    fg: t.accentPeriwinkle, bg: t.accentPeriwinkleDim, border: t.border },
    { label: 'Express',    fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border },
    { label: 'JavaScript', fg: t.fgMuted,          bg: t.surfaceElevated,     border: t.border }
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Waste Management System project card: Oracle PL/SQL and Node.js with triggers, ACID transactions, and 3NF/BCNF schema. Conceptual animated illustration.">
  <title>Waste Management System — Oracle PL/SQL</title>
  <desc>Oracle + Node.js system featuring PL/SQL procedures, functions, cursors, triggers (quantity validation and vehicle-capacity check), ACID transactions, 3NF/BCNF normalized schema, ER diagram, and project report.</desc>
  <defs>
    ${renderTerminalDefs(theme)}
  </defs>
  ${renderBaseStyles(theme)}
  <style>
    @media (prefers-reduced-motion: no-preference) {
      .flow-ok   { animation: showOk 8s ease-in-out infinite; }
      .flow-err  { animation: showErr 8s ease-in-out infinite; }
    }
    @keyframes showOk {
      0%, 46%  { opacity: 0.18; }
      52%, 94% { opacity: 1; }
      100%     { opacity: 0.18; }
    }
    @keyframes showErr {
      0%, 44%  { opacity: 1; }
      50%, 96% { opacity: 0.18; }
      100%     { opacity: 1; }
    }
  </style>

  ${renderPaneChrome(W, H, theme, {
    title: '~/projects/dbms-project',
    status: 'BUILT',
    statusColor: t.accentAmber,
    statusBg: t.accentAmberDim,
    statusBorder: t.accentAmber
  })}

  ${renderPrompt(42, 76, theme, 'cat dbms-project/README.md', { pathLabel: '~/projects', fontSize: 14, cursor: false })}

  <text x="42" y="128" font-size="24" font-weight="700" fill="${t.fg}">Waste Management System</text>
  <text x="42" y="156" font-size="13.5" fill="${t.accentAmber}" font-weight="600">Oracle PL/SQL  +  Node.js / Express</text>

  <g font-size="13" fill="${t.fgMuted}">
    <text x="42" y="196"><tspan fill="${t.accentMint}">▸</tspan> PL/SQL procedures, functions, cursors &amp; triggers</text>
    <text x="42" y="222"><tspan fill="${t.accentMint}">▸</tspan> Quantity validation &amp; vehicle-capacity checks</text>
    <text x="42" y="248"><tspan fill="${t.accentMint}">▸</tspan> ACID transactions with explicit COMMIT / ROLLBACK</text>
    <text x="42" y="274"><tspan fill="${t.accentMint}">▸</tspan> Schema normalised to 3NF / BCNF with ER diagram</text>
  </g>

  ${renderTagRow(42, 330, tags, 8)}

  <line x1="596" y1="108" x2="596" y2="372" stroke="${t.border}" stroke-width="1" stroke-dasharray="3 4"/>

  <line x1="42" y1="384" x2="${W - 42}" y2="384" stroke="${t.borderSoft}" stroke-width="1"/>
  ${renderPrompt(42, 414, theme, 'github.com/Satvik-4web/dbms-project', { pathLabel: '~', fontSize: 12.5, cmdColor: t.accentAmber, cursor: false })}

  <!-- Right panel: ER / Trigger Flow illustration -->
  <rect x="618" y="110" width="438" height="260" rx="10" fill="${t.surfaceSubtle}" stroke="${t.border}" stroke-width="1"/>
  <text x="636" y="136" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}">ER TRIGGER FLOW  ·  ILLUSTRATION</text>
  <line x1="636" y1="148" x2="1038" y2="148" stroke="${t.borderSoft}" stroke-width="1"/>

  <!-- Nodes -->
  <rect x="636" y="178" width="114" height="44" rx="7" fill="${t.surfaceElevated}" stroke="${t.border}" stroke-width="1"/>
  <text x="693" y="205" font-size="11" font-weight="700" fill="${t.fg}" text-anchor="middle">HOUSEHOLD</text>

  <line x1="750" y1="200" x2="778" y2="200" stroke="${t.fgSubtle}" stroke-width="1.3"/>
  <rect x="778" y="178" width="116" height="44" rx="7" fill="${t.surfaceElevated}" stroke="${t.accentPeriwinkle}" stroke-width="1.2"/>
  <text x="836" y="205" font-size="11" font-weight="700" fill="${t.accentPeriwinkle}" text-anchor="middle">COLLECTION</text>

  <line x1="894" y1="200" x2="922" y2="200" stroke="${t.fgSubtle}" stroke-width="1.3"/>
  <rect x="922" y="178" width="114" height="44" rx="7" fill="${t.surfaceElevated}" stroke="${t.border}" stroke-width="1"/>
  <text x="979" y="205" font-size="11" font-weight="700" fill="${t.fg}" text-anchor="middle">VEHICLE</text>

  <!-- Vertical line down to Trigger check -->
  <line x1="836" y1="222" x2="836" y2="250" stroke="${t.accentAmber}" stroke-width="1.3" stroke-dasharray="3 2"/>

  <!-- Trigger Reject state -->
  <g class="flow-err">
    <rect x="636" y="252" width="400" height="44" rx="7" fill="${t.accentRoseDim}" stroke="${t.accentRose}" stroke-width="1.2"/>
    <text x="652" y="271" font-size="11" font-weight="700" fill="${t.accentRose}">TRIGGER: REJECTED  →  ROLLBACK</text>
    <text x="652" y="287" font-size="10.5" fill="${t.fgMuted}">quantity &lt;= 0  or  exceeds vehicle capacity</text>
  </g>

  <!-- Trigger Commit state -->
  <g class="flow-ok">
    <rect x="636" y="308" width="400" height="44" rx="7" fill="${t.accentMintDim}" stroke="${t.accentMint}" stroke-width="1.2"/>
    <text x="652" y="327" font-size="11" font-weight="700" fill="${t.accentMint}">TRIGGER: VALID  →  COMMIT</text>
    <text x="652" y="343" font-size="10.5" fill="${t.fgMuted}">constraints satisfied · ACID write persisted</text>
  </g>
</svg>`;
}
