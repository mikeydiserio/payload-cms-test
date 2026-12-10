
import audit from './interact-audit.json'
import articles from './interact-articles.json'
import type { LayoutBlockNode, NavigationItem } from '@payload-cms/shared/seed/types'

const origin = 'https://interact.com.au'
const ndis = '/community/the-ndis/'
const locations = '/find-interact/'
const employment = '/our-inclusive-employment-australia-offices/'
type Menu = { label: string; path: string; children: Menu[] }
const menu: Menu[] = audit.nav
const contact = menu.find((item) => item.path === locations)
const offices = menu.flatMap((item) => item.children).find((item) => item.path === employment)
const officeStates = contact?.children ?? []
const employmentStates = offices?.children ?? []

const summaries: Record<string, string> = {
  '/': 'Interact Australia provides disability support, attendant care and inclusive employment services.',
  '/community/': 'Find support for everyday activities, participation in your community and greater independence.',
  [ndis]: 'The National Disability Insurance Scheme funds eligible disability supports. Interact can help you understand eligibility, the application process and how to use your plan.',
  '/community/individualised-support/': 'Explore individual disability supports for daily living, community participation and working towards your personal goals.',
  '/community/insurance-attendant-care/': 'Explore attendant care and individual support following a serious motor vehicle injury, including support through statutory insurance schemes.',
  '/inclusive-employment-australia/': 'Get individual support to prepare for work, find a role and stay employed through Inclusive Employment Australia.',
  '/inclusive-employment-australia/employers/': 'Find recruitment support and learn how to build a workplace that includes people with disability.',
  [employment]: 'Browse Interact offices that provide Inclusive Employment Australia services.',
  [locations]: 'Find an Interact Australia office by location or browse the state directories.',
  '/about-interact/': 'Learn about Interact Australia and its work in disability support, employment and community inclusion.',
  '/about-interact/our-team/': 'Meet the people responsible for leading Interact Australia and delivering its services.',
  '/about-interact/careers-at-interact/': 'Explore opportunities to support people with disability and work in an inclusive team.',
  '/about-interact/about-intowork/': 'Interact Australia is part of the IntoWork Group, which provides employment, education and community services.',
  '/about-interact/corporate-governance/': 'Learn about Interact Australia\'s board and oversight of the organisation.',
  '/about-interact/diversityandinclusion/': 'Read about Interact Australia\'s commitment to participation and accessibility across its workforce and services.',
  '/about-interact/reconciliation-action-plan/': 'Explore Interact Australia\'s Reflect Reconciliation Action Plan and commitments to Aboriginal and Torres Strait Islander peoples.',
  '/media-hub/': 'Explore news and stories from Interact Australia.',
  '/media-hub/in-the-news/': 'Find announcements and coverage of Interact Australia\'s services and community work.',
  '/media-hub/stories/': 'Read stories from participants and communities supported by Interact Australia.',
  '/inclusive-expressions-art-competition/': 'Explore Interact Australia\'s art competition and its celebration of creative expression.',
  '/about-interact/policies-and-publications/': 'Find policies and publications for community care and inclusive employment services.',
  '/privacy-policy/': 'Find information about how Interact Australia handles personal information and how to raise a privacy enquiry.',
  '/contact-us/': 'Ask about services and referrals or get help finding an Interact office.',
}
const escape = (value: string) => value.replace(/[&<>"']/g, (character) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character)
const link = (label: string, href: string) => '<a href="' + escape(href) + '">' + escape(label) + '</a>'
const list = (links: string[]) => '<ul>' + links.map((item) => '<li>' + item + '</li>').join('') + '</ul>'
const rich = (id: string, html: string): LayoutBlockNode => ({ id, component: 'richText', props: { html } })
const tiles = (id: string, items: Array<{ heading: string; href: string; description?: string; imageUrl?: string }>): LayoutBlockNode => ({
  id, component: 'basicTiles', props: { items, enableAnimation: false }, presentation: { variant: 'tinted' },
})

export const directoryItems = audit.pages.flatMap((item) => {
  const state = officeStates.find((group) => group.children.some((child) => child.path === item.path))
  if (!state) return []
  const address = item.details?.find(([label]) => label === 'Address')?.[1]?.split(/\s+Tel:/i)[0] || item.address?.[0]
  return [{
    title: item.headings[0] || item.label,
    subtitle: address,
    category: employmentStates.some((group) => group.children.some((child) => child.path === item.path))
      ? 'Inclusive Employment Australia' : 'Interact office',
    location: item.headings[0] || item.label,
    state: state.label,
    postcode: address?.match(/\b\d{4}\b/)?.[0],
    summary: undefined,
    url: item.path,
    phone: '1300 388 873',
    email: undefined,
    badge: undefined,
    tags: [],
    meta: {},
  }]
})

export const pages = audit.pages.map((item) => {
  const { path } = item
  const title = path === '/' ? 'Interact Australia' : item.headings[0] || item.label
  const office = directoryItems.find((entry) => entry.url === path)
  const description = summaries[path] ?? ('Contact the ' + title + ' office for information about local services and appointments.')
  const parent = menu.find((group) => group.children.some((child) => child.path === path))
  const blocks: LayoutBlockNode[] = [
    ...(path === '/' ? [] : [{
      id: 'breadcrumbs', component: 'breadcrumbs',
      props: { currentLabel: title, parentLabel: parent?.label, parentHref: parent?.path },
    }]),
    {
      id: 'banner', component: 'heroBanner',
      props: { heading: title, description, backgroundColor: '#152744', contentAlignment: 'left' },
      presentation: { variant: office ? 'compact' : 'tinted' },
    },
  ]

  if (office) {
    const details = (item.details ?? []).filter(([, value]) => value)
    blocks.push(rich('office-details', details.map(([label, value]) =>
      '<h2>' + escape(label) + '</h2><p>' + escape(value.replace(/\s+(?=(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b)/g, ' | ')) + '</p>').join('')
      + '<p>' + link('Call 1300 388 873', 'tel:1300388873') + ' · '
      + link('Get directions', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((office.subtitle || title) + ', Australia')) + '</p>'))
  } else if (item.image) {
    blocks.push({
      id: 'intro', component: 'contentFeature',
      props: {
        heading: path === ndis ? 'Get started with the NDIS'
          : path === '/' ? 'Support for everyday living and employment'
          : item.headings[1] && item.headings[1].length < 100 && item.headings[1] !== 'Contact Us' ? item.headings[1] : title,
        description: path === ndis ? 'Check eligibility, learn what your plan can cover and get help choosing and paying for supports.' : description,
        imageUrl: new URL(item.image, origin).href,
        textSide: 'left',
        ctaLabel: path === '/' || path === ndis ? 'Talk to Interact' : undefined,
        ctaHref: '/contact-us/',
        enableAnimation: false,
      },
    })
  }

  if (path === '/about-interact/our-team/' || path === '/about-interact/corporate-governance/') {
    const profiles = item.headings.slice(3).flatMap((heading) => {
      const [role, name] = heading.split(' \u2013 ')
      return name ? [{ role, name }] : []
    })
    if (profiles.length) blocks.push({
      id: 'profiles', component: 'profileGrid',
      props: { heading: path.endsWith('/our-team/') ? 'Leadership team' : 'Board members', profiles },
    })
  }

  if (path === '/community/insurance-attendant-care/') blocks.push(tiles('schemes', [
    { heading: 'NIISQ', href: 'https://niis.qld.gov.au/', description: 'Queensland National Injury Insurance Scheme' },
    { heading: 'icare', href: 'https://www.icare.nsw.gov.au/', description: 'New South Wales lifetime care and support' },
    { heading: 'TAC', href: 'https://www.tac.vic.gov.au/', description: 'Victoria Transport Accident Commission' },
  ]))

  if (path === '/community/individualised-support/') blocks.push(tiles('support-options', [
    { heading: 'Understanding the NDIS', href: ndis, description: 'Learn about eligibility and using your plan.' },
    { heading: 'Find your nearest office', href: locations, description: 'Talk to the local team about support availability.' },
  ]))

  if (path === '/inclusive-employment-australia/employers/') blocks.push(tiles('employer-support', [
    { heading: 'Recruitment and workplace support', href: '/contact-us/', description: 'Speak to Interact about vacancies, adjustments and ongoing support.' },
    { heading: 'Find an employment office', href: employment, description: 'Connect with an employment services team in your region.' },
  ]))

  const groups = path === employment ? employmentStates : path === locations ? officeStates : []
  if (groups.length) {
    if (path === locations) blocks.push({ id: 'directory', component: 'DirectoryFeed', props: { heading: 'Search for an office', pageSize: 12 } })
    for (const group of groups) {
      blocks.push({
        ...rich('offices-' + group.label, '<h2>' + escape(group.label) + '</h2>' + list(group.children.map((child) => link(child.label, child.path)))),
        presentation: { customId: group.label.toLowerCase().replaceAll(' ', '-') },
      })
    }
  }

  const documents = (item.links ?? []).filter(([, href]) => /\.pdf(?:$|\?)/i.test(href))
  if (path === ndis && documents.length) {
    const labels = ['The participant journey', 'Applying for the NDIS', 'Creating your NDIS plan', 'Using your NDIS plan']
    blocks.push(tiles('guides', documents.map(([label, href], index) => ({
      heading: labels[index] ?? label, href, description: 'Download the PDF guide',
    }))))
    if (item.video) blocks.push(rich('video', '<h2>NDIS Australia</h2><p>' + link('Watch the NDIS explainer on YouTube', item.video.replace('/embed/', '/watch?v=').replace(/\?$/, '')) + '</p>'))
  } else if (documents.length) {
    blocks.push(rich('documents', '<h2>Downloads</h2>' + list(documents.map(([label, href]) => link(label, href)))))
  }

  if (path === '/contact-us/') blocks.push({
    id: 'contact', component: 'form', props: { formSlug: 'contact-us', heading: 'Send a message' },
  })

  const related = path === '/' ? menu.filter((entry) => entry.path !== locations)
    : menu.find((entry) => entry.path === path)?.children.filter((entry) => entry.path) ?? []
  if (related.length) blocks.push(tiles('related', related.map((entry) => ({
    heading: entry.label, href: entry.path, description: summaries[entry.path],
  }))))

  const media = articles[path as keyof typeof articles];
  if (media?.length) blocks.push(tiles('articles', media));

  if (path !== '/' && !office) {
    blocks.push(rich('source', '<p>' + link('More information on Interact Australia', origin + path) + '</p>'))
  }
  return { path, title, description, blocks }
})

export const primaryMenu: NavigationItem[] = [...menu, {label: 'Search', path: '/search', children: [] }].flatMap((top, topIndex) => {
  const id = 'nav-' + topIndex
  const children = top.children.flatMap((child) => child.path === employment
    ? [{ ...child, children: [] }, ...child.children]
    : [child])
  return [
    { id, label: top.label, href: top.path, openInNewTab: false },
    ...children.flatMap((child, childIndex) => {
      const childId = id + '-' + childIndex
      const href = child.path || (top.path === locations ? locations : employment)
        + '#' + child.label.toLowerCase().replaceAll(' ', '-')
      return [
        { id: childId, parentId: id, label: child.label, href, openInNewTab: false },
        ...child.children.map((leaf, leafIndex) => ({
          id: childId + '-' + leafIndex, parentId: childId, label: leaf.label, href: leaf.path, openInNewTab: false,
        })),
      ]
    }),
  ]
})
