export const site = {
  name: 'BridgerPeak Technology',
  /** Registered entity; BridgerPeak Technology is its trade name (DBA). Shown on the legal pages only. */
  legalEntity: 'IDLogix Consulting Inc.',
  tagline: 'Reliable connectivity, wherever you build.',
  description:
    'Managed construction internet, commercial network engineering and infrastructure support across Southwest Montana. Based in Bozeman.',
  locality: 'Bozeman',
  region: 'MT',
  serviceArea: ['Bozeman', 'Big Sky', 'Belgrade', 'Livingston', 'Southwest Montana'],
  /** Public contact address (Cloudflare Email Routing alias). Pages hide it if empty. */
  email: 'info@bridgerpeaktechnology.com' as string,
};

export const quoteHref = '/request-quote';

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const primaryNav: NavItem[] = [
  { href: '/', label: 'Home' },
  {
    href: '/jobsite-connectivity',
    label: 'Jobsite connectivity',
    children: [{ href: '/business-satellite-internet', label: 'Business satellite internet' }],
  },
  {
    href: '/commercial-infrastructure',
    label: 'Commercial networks',
    children: [{ href: '/wifi-site-surveys', label: 'Wi-Fi site surveys' }],
  },
  {
    href: '/managed-infrastructure',
    label: 'Managed infrastructure',
    children: [{ href: '/managed-firewalls', label: 'Managed firewalls' }],
  },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const serviceNav = [
  { href: '/jobsite-connectivity', label: 'Jobsite connectivity' },
  { href: '/business-satellite-internet', label: 'Business satellite internet' },
  { href: '/commercial-infrastructure', label: 'Commercial networks' },
  { href: '/wifi-site-surveys', label: 'Wi-Fi site surveys' },
  { href: '/managed-infrastructure', label: 'Managed infrastructure' },
  { href: '/managed-firewalls', label: 'Managed firewalls' },
];

export const companyNav = [
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/** Header call to action by page (brief §01). Unlisted pages get "Contact us". */
export function headerCta(path: string): { href: string; label: string } {
  const p = path.replace(/\/$/, '') || '/';
  if (['/', '/jobsite-connectivity', '/contact'].includes(p)) return { href: quoteHref, label: 'Request a jobsite quote' };
  if (p === '/business-satellite-internet') return { href: '/contact?service=satellite', label: 'Discuss your project' };
  if (p === '/commercial-infrastructure' || p === '/wifi-site-surveys')
    return { href: '/contact?service=commercial', label: 'Discuss your project' };
  if (p === '/managed-infrastructure' || p === '/managed-firewalls')
    return { href: '/contact?service=managed', label: 'Request an assessment' };
  return { href: '/contact', label: 'Contact us' };
}

export const legalNav = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms' },
];
