export const site = {
  name: 'BridgerPeak Technology',
  /** Registered entity; BridgerPeak Technology is its trade name (DBA). Shown on the legal pages only. */
  legalEntity: 'IDLogix Consulting Inc.',
  tagline: 'Reliable connectivity, wherever you build.',
  description:
    'Managed jobsite internet and Wi-Fi for construction trailers and remote sites in Bozeman, Big Sky and Southwest Montana. Satellite, managed Wi-Fi and optional cellular failover.',
  locality: 'Bozeman',
  region: 'MT',
  serviceArea: ['Bozeman', 'Big Sky', 'Belgrade', 'Livingston', 'Southwest Montana'],
  /** Public contact address (Cloudflare Email Routing alias). Pages hide it if empty. */
  email: 'info@bridgerpeaktechnology.com' as string,
};

export const quoteHref = '/request-quote';

export const primaryNav = [
  { href: '/jobsite-connectivity', label: 'Jobsite connectivity' },
  { href: '/commercial-infrastructure', label: 'Commercial networks' },
  { href: '/managed-infrastructure', label: 'Managed infrastructure' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
];

export const footerNav = [...primaryNav, { href: '/contact', label: 'Contact' }];

export const legalNav = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms' },
];
