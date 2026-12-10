import type { GlobalConfig } from 'payload'
import { anyone, isAdmin } from '../access/index'
import { href } from '../blocks/fields'
import { revalidateSite } from '../hooks/revalidate'

/** General identity, SEO defaults, analytics, theme and cookie consent (source "Settings" screens). */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: anyone, update: isAdmin },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'siteName', type: 'text', required: true, defaultValue: 'IntoWork Australia' },
            { name: 'tagline', type: 'text' },
            {
              name: 'robotsDisallowAll',
              type: 'checkbox',
              label: 'Ask search engines not to index this site',
              defaultValue: true,
            },
          ],
        },
        {
          label: 'SEO defaults',
          fields: [
            {
              name: 'titleTemplate',
              type: 'text',
              defaultValue: '%s | IntoWork Australia',
              admin: { description: '%s is replaced by the page title.' },
            },
            { name: 'defaultDescription', type: 'textarea', maxLength: 320 },
            { name: 'defaultOgImage', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Analytics',
          fields: [
            {
              name: 'analytics',
              type: 'group',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false },
                {
                  name: 'provider',
                  type: 'select',
                  defaultValue: 'none',
                  options: ['none', 'ga4', 'plausible', 'posthog', 'custom'],
                },
                { name: 'trackingId', type: 'text' },
                { name: 'scriptUrl', type: 'text', label: 'Custom script URL (https)' },
                { name: 'gtmContainerId', type: 'text', label: 'Google Tag Manager container ID' },
                { name: 'metaPixelId', type: 'text', label: 'Meta Pixel ID' },
                { name: 'linkedInPartnerId', type: 'text', label: 'LinkedIn partner ID' },
              ],
            },
          ],
        },
        {
          label: 'Theme',
          fields: [
            {
              name: 'theme',
              type: 'group',
              fields: [
                { name: 'primaryColor', type: 'text', defaultValue: '#18181b' },
                { name: 'accentColor', type: 'text', defaultValue: '#126657' },
              ],
            },
          ],
        },
        {
          label: 'Cookie consent',
          fields: [
            {
              name: 'cookieConsent',
              type: 'group',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false },
                { name: 'consentVersion', type: 'text', defaultValue: '1' },
                { name: 'bannerTitle', type: 'text', defaultValue: 'We use cookies' },
                {
                  name: 'bannerDescription',
                  type: 'textarea',
                  defaultValue:
                    'We use essential cookies to make this site work and optional analytics or marketing cookies with your permission.',
                },
                href('privacyPolicyUrl', 'Privacy policy URL'),
                { name: 'privacyPolicyLabel', type: 'text', defaultValue: 'Privacy Policy' },
                { name: 'acceptAllLabel', type: 'text', defaultValue: 'Accept all' },
                { name: 'rejectAllLabel', type: 'text', defaultValue: 'Reject non-essential' },
                { name: 'customizeLabel', type: 'text', defaultValue: 'Customize' },
                {
                  name: 'analyticsDescription',
                  type: 'text',
                  defaultValue: 'Helps us understand how visitors use the site.',
                },
                {
                  name: 'marketingDescription',
                  type: 'text',
                  defaultValue: 'Used to measure campaigns and deliver relevant ads.',
                },
                { name: 'defaultAnalytics', type: 'checkbox', defaultValue: false },
                { name: 'defaultMarketing', type: 'checkbox', defaultValue: false },
              ],
            },
          ],
        },
      ],
    },
  ],
}
