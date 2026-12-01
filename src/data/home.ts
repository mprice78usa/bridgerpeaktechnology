// Homepage content. SiteConnect packages, industries and photos live in src/content (edited
// through Pages CMS); packageRows are the schedule's row labels, keyed to package fields.
// No prices, speeds or uptime figures — see CLAUDE.md content rules.

export const packageRows = [
  { key: 'bestFor', label: 'Best for' },
  { key: 'internet', label: 'Internet' },
  { key: 'wifi', label: 'Wi-Fi' },
  { key: 'network', label: 'Network' },
  { key: 'monitoring', label: 'Monitoring' },
] as const;

export const steps = [
  { title: 'Assess', body: 'We visit the site and check sky view, power, and where people and cameras need coverage.' },
  { title: 'Design', body: 'We plan equipment placement, coverage and separate networks for staff, guests and cameras.' },
  { title: 'Deploy', body: 'We mount, cable and test everything, so the trailer is ready when your team moves in.' },
  { title: 'Monitor', body: 'We watch the network remotely and handle changes as the site grows and moves.' },
  {
    title: 'Recover or transition',
    body: 'At closeout we remove the equipment, or help move the building to a permanent connection.',
  },
];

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

export const beyond = [
  {
    title: 'Wi-Fi surveys and heatmaps',
    body: 'Measure coverage before buying access points, or find out why existing Wi-Fi struggles.',
    href: '/commercial-infrastructure',
  },
  {
    title: 'Networks for new buildings',
    body: 'Plan cabling, equipment rooms and coverage alongside the construction schedule.',
    href: '/commercial-infrastructure',
  },
  {
    title: 'Firewall deployment and maintenance',
    body: 'Install, update and look after firewalls and network security over the long term.',
    href: '/managed-infrastructure',
  },
];

export const industries = [
  { name: 'Hotels and lodging', body: 'Guest and back-of-house Wi-Fi that covers the whole property.' },
  { name: 'Restaurants', body: 'Separate networks for guests and staff, with coverage from dining room to patio.' },
  { name: 'Commercial buildings', body: 'Coverage surveys, tenant networks and firewall management.' },
  { name: 'Remote operations', body: 'Connectivity for sites that are a long way from the nearest cable.' },
];
