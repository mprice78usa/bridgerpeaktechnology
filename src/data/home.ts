// Structural data that stays in code. Page text, packages, industries and photos live in
// src/content (edited through Pages CMS); packageRows are the schedule's row labels, keyed to
// package fields.
// No prices, speeds or uptime figures — see CLAUDE.md content rules.

export const packageRows = [
  { key: 'bestFor', label: 'Best for' },
  { key: 'internet', label: 'Internet' },
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'network', label: 'Network' },
  { key: 'monitoring', label: 'Monitoring' },
] as const;

export const networkStages = [
  { stage: 'Internet', nodes: [{ name: 'Satellite' }, { name: 'Cellular', note: 'optional' }] },
  { stage: 'Gateway', nodes: [{ name: 'Peplink router', note: 'combines and fails over between connections' }] },
  { stage: 'Security', nodes: [{ name: 'Firewall' }] },
  { stage: 'Distribution', nodes: [{ name: 'Switch' }, { name: 'Access points' }] },
  {
    stage: 'On site',
    nodes: [{ name: 'Office staff' }, { name: 'Plan room' }, { name: 'Cameras' }, { name: 'Guest Wi-Fi' }],
  },
];
