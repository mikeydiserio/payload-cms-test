/**
 * Site-wide defaults copied from nobs-cms:
 * - header: `packages/shared/src/settings.ts` (`headerSettingsSchema` defaults)
 * - footer: `intowork-demo-frontend/src/components/delivery/site-footer.tsx` (DEFAULT_FOOTER_*, brand order and labels)
 * - settings: `intowork-demo-backend/src/db/seed.ts` (`defaultSettings`)
 */

export const headerDefaults = {
  logoAlt: 'IntoWork Australia',
  phoneLabel: 'Call Us',
  phoneDisplay: '1300 99 WORK (9675)',
  phoneHref: 'tel:1300999675',
  ctaLabel: 'Contact Us',
  ctaHref: '/contact-us/',
  ctaOpenInNewTab: false,
}

export const footerDefaults = {
  address: '192 High Street Northcote, VIC 3070',
  phoneDisplay: '1300 99 WORK (9675)',
  phoneHref: 'tel:1300999675',
  email: 'info@intowork.com.au',
  aboutHeading: 'About',
  aboutLinks: [
    { label: 'About Us', href: '/about/about-us/', openInNewTab: false },
    { label: 'About The IntoWork Group', href: '/about-the-intowork-group/', openInNewTab: false },
    { label: 'Certifications', href: '/about/certifications/', openInNewTab: false },
    {
      label: 'AI Transparency Statement',
      href: 'https://intowork.com.au/wp-content/uploads/2026/04/IntoWork-Group-AI-Transparency-Statement.pdf',
      openInNewTab: true,
    },
  ],
  socialHeading: 'Follow Us On Socials',
  socialLinks: [
    { label: 'YouTube', mark: '▶', href: 'https://www.youtube.com/watch?v=eVv4V7vdl5c' },
    { label: 'Facebook', mark: 'f', href: 'https://www.facebook.com/intoworkaustralia/' },
    { label: 'LinkedIn', mark: 'in', href: 'https://www.linkedin.com/company/intoworkaustralia/' },
  ],
  acknowledgementText:
    'We acknowledge the Traditional Custodians of Country throughout Australia and recognise their continuing connection to lands, waters and communities. We pay our respect to Aboriginal and Torres Strait Islander people and cultures and we extend our respect to the Elders past and present.',
  showBrands: true,
  copyrightText: '',
  /** Source `navigation.footer` menu, followed by the Privacy link the footer appends when none exists. */
  bottomLinks: [
    { label: 'Certifications', href: '/about/certifications/', openInNewTab: false },
    { label: 'Contact', href: '/contact-us/', openInNewTab: false },
    {
      label: 'Privacy',
      href: 'https://intowork.com.au/wp-content/uploads/2024/05/IntoWork-Australia-Privacy-Policy.pdf',
      openInNewTab: false,
    },
  ],
  brandOrder: [
    'aga',
    'atcnb',
    '__trashed',
    'att',
    'findstaff',
    'help-enterprises',
    'interact-australia',
    'intojobs-2',
    'intowork',
    'itfe',
    'mas-national',
    'mrael',
    'nara-training-assessing',
    'skillhire',
    'work-training',
  ],
  brandLabels: { atcnb: 'ATCNB', att: 'ATTC' } as Record<string, string>,
}

export const siteSettingsDefaults = {
  siteName: 'IntoWork Australia',
  tagline: 'Employment, education and community support',
  robotsDisallowAll: true,
  titleTemplate: '%s | IntoWork Australia',
  defaultDescription: 'Explore employment, training and support services from IntoWork Australia.',
  analytics: { enabled: false, provider: 'none' as const, trackingId: '', scriptUrl: '' },
  theme: { primaryColor: '#18181b', accentColor: '#126657' },
  cookieConsent: { enabled: false },
}
