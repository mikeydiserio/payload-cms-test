export const headerDefaults = {
  logoAlt: 'Interact Australia', phoneLabel: 'Call Us', phoneDisplay: '1300 388 873',
  phoneHref: 'tel:1300388873', ctaLabel: 'Contact Us', ctaHref: '/contact-us/', ctaOpenInNewTab: false,
}
const link = (label: string, href: string) => ({ label, href, openInNewTab: false })
export const footerDefaults = {
  address: '', phoneDisplay: headerDefaults.phoneDisplay, phoneHref: headerDefaults.phoneHref,
  email: 'enquiries@interact.com.au', aboutHeading: 'Interact Australia',
  aboutLinks: [
    link('Community & Care Services', '/community/'), link('About IntoWork', '/about-interact/about-intowork/'),
    link('Media Hub', '/media-hub/'), link('Contact Us', '/contact-us/'),
  ],
  socialHeading: 'Follow Interact',
  socialLinks: [
    { label: 'YouTube', mark: '>', href: 'https://www.youtube.com/@interactaustralia8389' },
    { label: 'Facebook', mark: 'f', href: 'https://www.facebook.com/InteractAust' },
    { label: 'LinkedIn', mark: 'in', href: 'https://www.linkedin.com/company/interact-australia/' },
  ],
  acknowledgementText: 'Interact Australia welcomes people of all backgrounds and abilities.',
  showBrands: false, copyrightText: 'Interact Australia',
  bottomLinks: [
    link('Find Interact', '/find-interact/'), link('Policies and Publications', '/about-interact/policies-and-publications/'),
    link('Privacy Policy', '/privacy-policy/'),
  ],
  brandOrder: [],
  brandLabels: {} as Record<string, string>,
}
export const siteSettingsDefaults = {
  siteName: 'Interact Australia', tagline: 'Disability support and inclusive employment', robotsDisallowAll: true,
  titleTemplate: '%s | Interact Australia',
  defaultDescription: 'Find disability supports, community care and employment services from Interact Australia.',
  analytics: { enabled: false, provider: 'none' as const, trackingId: '', scriptUrl: '' },
  theme: { primaryColor: '#152744', accentColor: '#a84416' },
  cookieConsent: { enabled: false },
}
