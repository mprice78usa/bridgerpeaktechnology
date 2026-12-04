export const site = {
  name: 'BridgerPeak Technology',
  /** Registered entity; BridgerPeak Technology is its trade name (DBA). Shown on the legal pages only. */
  legalEntity: 'IDLogix Consulting Inc.',
  tagline: 'Reliable connectivity, wherever you build.',
  description:
    'Jobsite connectivity, structured cabling, network engineering and managed network services for construction and businesses across Southwest Montana.',
  locality: 'Bozeman',
  region: 'MT',
  serviceArea: ['Bozeman', 'Big Sky', 'Belgrade', 'Livingston', 'Southwest Montana'],
  /** Public contact address (Cloudflare Email Routing alias). Pages hide it if empty. */
  email: 'info@bridgerpeaktechnology.com' as string,
};

export const quoteHref = '/request-quote';

/** Main navigation (brief V2): direct links, no dropdowns. The logo links home. */
export const primaryNav = [
  { href: '/jobsite-connectivity', label: 'Jobsite connectivity' },
  { href: '/network-infrastructure', label: 'Network infrastructure' },
  { href: '/managed-services', label: 'Managed services' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
];

export const serviceNav = primaryNav.slice(0, 3);

export const companyNav = [
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: quoteHref, label: 'Request a quote' },
];

export const legalNav = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms' },
];
