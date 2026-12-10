'use client';

import Link from 'next/link';
import { siteIdentity } from '@/site-identity';
import {
  intoworkBrands,
  isSafeAssetUrl,
  isSafeHref,
  type FooterLinkItem,
  type FooterSettings,
  type FooterSocialItem,
  type LayoutDeliveryPayload,
} from '../../lib/shared/index';
import { CookieSettingsButton } from '../ui/index';
import styled from 'styled-components';

const Footer = styled.footer`
  background: #fff;
  color: #17171d;
  font-family: Arial, sans-serif;
  font-size: 1.08rem;
  line-height: 1.65;

  a:hover,
  a:focus-visible {
    text-decoration: underline;
  }
`;

const Inner = styled.div`
  width: min(100%, 94rem);
  margin-inline: auto;
  padding-inline: clamp(1.4rem, 4vw, 3rem);
`;

const Top = styled(Inner)`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.4fr;
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(3rem, 7.5vw, 10rem) clamp(3rem, 5vw, 8rem);

  h2 {
    margin: 1rem 0 1.2rem;
    color: #04083e;
    font-size: inherit;
  }
  address {
    margin-top: 2.8rem;
    font-style: normal;
  }
  address a,
  nav a {
    display: block;
    width: fit-content;
  }
  img {
    display: block;
    width: min(100%, 15.5rem);
    height: auto;
  }

  @media (max-width: 52rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    padding-block: 2rem;
    h2 { margin: 0 0 0.75rem; }
    address { margin-top: 1rem; }
  }
  @media (max-width: 34rem) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Social = styled.ul`
  display: flex;
  align-items: center;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;

  a {
    display: grid;
    place-items: center;
    min-width: 2.3rem;
    height: 2.3rem;
    border-radius: 0.2rem;
    background: #04083e;
    color: #fff;
    font-weight: 700;
    font-size: 1.55rem;
    line-height: 1;
  }

  a[data-platform='YouTube'] {
    min-width: 3rem;
    border-radius: 0.55rem;
    font-size: 1.3rem;
  }
  a[data-platform='Facebook'] {
    border-radius: 50%;
  }
`;

const Acknowledgement = styled.div`
  border-top: 1px solid #e8e8ea;
  text-align: center;
  padding-block: 2.2rem 3.4rem;

  @media (max-width: 52rem) { padding-block: 1.5rem; }

  p {
    max-width: 108ch;
    margin: 0 auto;
  }
`;

const Brands = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.1rem 0.55rem;
  color: #626e7c;
  font-size: 0.94rem;
  margin-top: 2.8rem;

  @media (max-width: 52rem) { margin-top: 1rem; }
`;

const Bottom = styled.div`
  border-top: 1px solid #e8e8ea;
  padding-block: clamp(1.5rem, 3.5vw, 4.5rem);
`;

const BottomInner = styled(Inner)`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem 2rem;

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
  }
`;

export const DEFAULT_FOOTER_ABOUT_LINKS: FooterLinkItem[] = [
  { id: 'about-us', label: 'About Us', href: '/about/about-us/', openInNewTab: false },
  {
    id: 'about-group',
    label: 'About The IntoWork Group',
    href: '/about-the-intowork-group/',
    openInNewTab: false,
  },
  { id: 'certifications', label: 'Certifications', href: '/about/certifications/', openInNewTab: false },
  {
    id: 'ai-transparency',
    label: 'AI Transparency Statement',
    href: 'https://intowork.com.au/wp-content/uploads/2026/04/IntoWork-Group-AI-Transparency-Statement.pdf',
    openInNewTab: true,
  },
];

export const DEFAULT_FOOTER_SOCIAL_LINKS: FooterSocialItem[] = [
  { id: 'social-youtube', label: 'YouTube', mark: '▶', href: 'https://www.youtube.com/watch?v=eVv4V7vdl5c' },
  { id: 'social-facebook', label: 'Facebook', mark: 'f', href: 'https://www.facebook.com/intoworkaustralia/' },
  { id: 'social-linkedin', label: 'LinkedIn', mark: 'in', href: 'https://www.linkedin.com/company/intoworkaustralia/' },
];

export const DEFAULT_FOOTER_ACKNOWLEDGEMENT =
  'We acknowledge the Traditional Custodians of Country throughout Australia and recognise their continuing connection to lands, waters and communities. We pay our respect to Aboriginal and Torres Strait Islander people and cultures and we extend our respect to the Elders past and present.';

export const DEFAULT_FOOTER_SETTINGS: Required<FooterSettings> = {
  logoUrl: '',
  address: '192 High Street Northcote, VIC 3070',
  phoneDisplay: '1300 99 WORK (9675)',
  phoneHref: 'tel:1300999675',
  email: 'info@intowork.com.au',
  aboutHeading: 'About',
  aboutLinks: DEFAULT_FOOTER_ABOUT_LINKS,
  socialHeading: 'Follow Us On Socials',
  socialLinks: DEFAULT_FOOTER_SOCIAL_LINKS,
  acknowledgementText: DEFAULT_FOOTER_ACKNOWLEDGEMENT,
  showBrands: true,
  copyrightText: '',
};

const brandLabels: Record<string, string> = {
  atcnb: 'ATCNB',
  att: 'ATTC',
};
const orderedBrands = [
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
];
const defaultBrands = orderedBrands.flatMap((slug) => {
  if (slug === 'intowork') return [{ name: 'IntoWork', website: '/' }];
  const brand = intoworkBrands.find((entry) => entry.slug === slug);
  return brand ? [{ ...brand, name: brandLabels[slug] ?? brand.name }] : [];
});

export function SiteFooter({
  site,
  generatedAt,
}: {
  generatedAt?: string;
  site: Pick<LayoutDeliveryPayload['site'], 'name' | 'logoUrl' | 'footerLinks' | 'cookieConsent'> & {
    // Payload port: the brand row is editable in the Footer global instead of hard-coded.
    footer?: LayoutDeliveryPayload['site']['footer'] & { brands?: Array<{ name: string; website: string }> };
  };
}) {
  const cfg = site.footer;
  const brands = cfg?.brands?.length ? cfg.brands.filter(({ website }) => isSafeHref(website)) : defaultBrands;
  const resolvedLogoUrl = cfg?.logoUrl || site.logoUrl || '';
  const address = cfg?.address ?? DEFAULT_FOOTER_SETTINGS.address;
  const phoneDisplay = cfg?.phoneDisplay ?? DEFAULT_FOOTER_SETTINGS.phoneDisplay;
  const phoneHrefRaw = cfg?.phoneHref ?? DEFAULT_FOOTER_SETTINGS.phoneHref;
  const phoneHref = phoneHrefRaw && isSafeHref(phoneHrefRaw) ? phoneHrefRaw : '';
  const email = cfg?.email ?? DEFAULT_FOOTER_SETTINGS.email;
  const aboutHeading = cfg?.aboutHeading ?? DEFAULT_FOOTER_SETTINGS.aboutHeading;
  const aboutLinks = (cfg?.aboutLinks ?? DEFAULT_FOOTER_ABOUT_LINKS).filter((link) =>
    isSafeHref(link.href)
  );
  const socialHeading = cfg?.socialHeading ?? DEFAULT_FOOTER_SETTINGS.socialHeading;
  const socialLinks = (cfg?.socialLinks ?? DEFAULT_FOOTER_SOCIAL_LINKS).filter((link) =>
    isSafeHref(link.href)
  );
  const acknowledgementText =
    cfg?.acknowledgementText !== undefined
      ? cfg.acknowledgementText
      : DEFAULT_FOOTER_ACKNOWLEDGEMENT;
  const showBrands = cfg?.showBrands ?? true;
  const copyrightText = cfg?.copyrightText || `© ${generatedAt ? new Date(generatedAt).getUTCFullYear() : 2026} ${site.name}`;

  const footerLinks = site.footerLinks.filter(
    ({ href }) =>
      isSafeHref(href) &&
      !aboutLinks.some((link) => link.href.replace(/\/$/, '') === href.replace(/\/$/, ''))
  );
  const hasPrivacy = footerLinks.some(({ label }) => label.toLowerCase().includes('privacy'));

  return (
    <Footer>
      <Top>
        <div>
          <Link href="/">
            {resolvedLogoUrl && isSafeAssetUrl(resolvedLogoUrl) ? (
              <img src={resolvedLogoUrl} alt={site.name} />
            ) : (
              site.name
            )}
          </Link>
          {address || (phoneDisplay && phoneHref) || email ? (
            <address>
              {address}
              {phoneDisplay && phoneHref ? <a href={phoneHref}>{phoneDisplay}</a> : null}
              {email ? <a href={`mailto:${email}`}>{email}</a> : null}
            </address>
          ) : null}
        </div>
        {aboutLinks.length > 0 ? (
          <nav aria-label={aboutHeading || 'About'}>
            <h2>{aboutHeading}</h2>
            {aboutLinks.map(({ id, label, href, openInNewTab }) => (
              <Link
                key={id || href}
                href={href}
                target={openInNewTab ? '_blank' : undefined}
                rel={openInNewTab ? 'noopener noreferrer' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        ) : null}
        {socialLinks.length > 0 ? (
          <nav aria-label="Social media">
            <h2>{socialHeading}</h2>
            <Social>
              {socialLinks.map(({ id, label, mark, href }) => (
                <li key={id || label}>
                  <a href={href} aria-label={label} data-platform={label}>
                    <span aria-hidden="true">{mark}</span>
                  </a>
                </li>
              ))}
            </Social>
          </nav>
        ) : null}
      </Top>
      {acknowledgementText || showBrands ? (
        <Acknowledgement>
          <Inner>
            {acknowledgementText ? <p>{acknowledgementText}</p> : null}
            {showBrands ? (
              <Brands aria-label="IntoWork brands">
                {brands.map(({ name, website }, index) => (
                  <span key={name}>
                    {index > 0 && <span aria-hidden="true">/ </span>}
                    <a href={website}>{name}</a>
                  </span>
                ))}
              </Brands>
            ) : null}
          </Inner>
        </Acknowledgement>
      ) : null}
      <Bottom>
        <BottomInner>
          <span>{copyrightText}</span>
          <nav aria-label="Footer links">
            {footerLinks.map(({ id, label, href }) => (
              <Link key={id} href={href}>
                {label}
              </Link>
            ))}
            {!hasPrivacy && (
              <Link href={siteIdentity.privacyHref}>
                Privacy
              </Link>
            )}
            {site.cookieConsent?.enabled ? <CookieSettingsButton /> : null}
          </nav>
        </BottomInner>
      </Bottom>
    </Footer>
  );
}
