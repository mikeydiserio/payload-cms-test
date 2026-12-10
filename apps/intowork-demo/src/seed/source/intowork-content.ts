import type { LayoutBlockNode, NavigationItem } from '@payload-cms/shared/seed/types';
import { homepageBlocks } from './homepage-blocks';
import { aboutClosingBlocks, aboutHeroBanners, aboutPageDetails, aboutPagesWithoutBreadcrumbs } from './about-pages';
import { brandPages, groupBlocks, groupHeroBanner, groupPath, groupTitle } from './group-pages';
import { collectivePage } from './collective-page';
import { contactPage, initiativePages, mediaHubPages } from './other-nav-pages';
import { serviceDetailPages, servicePages } from './service-pages';

interface PageSummary {
  path: string;
  title: string;
  description: string;
}

interface SitePage extends PageSummary {
  blocks: LayoutBlockNode[];
}

const home: PageSummary = {
  path: '/',
  title: 'IntoWork Australia',
  description: 'Find your next step in employment, education and community support.',
};

const about: PageSummary = {
  path: '/about/about-us',
  title: 'About Us',
  description: 'IntoWork works with individuals, employers and communities to improve access to employment, skills and support.',
};

const group: PageSummary = {
  path: groupPath,
  title: groupTitle,
  description: 'Meet the specialist businesses working across employment, education and community support.',
};

const aboutPages: PageSummary[] = [
  about,
  { path: '/about/our-shared-values', title: 'Our Shared Values', description: 'The values that guide how IntoWork works.' },
  { path: '/about/governance', title: 'Governance', description: 'How the board oversees the group.' },
  { path: '/about/certifications', title: 'Certifications', description: 'Quality and assurance across the group.' },
  { path: '/about/corporate-publications', title: 'Corporate Publications', description: 'Strategic plans and annual reports.' },
  { path: '/about/join-the-intowork-team', title: 'Join The IntoWork Team', description: 'Explore opportunities across the group.' },
  { path: '/about/our-reconciliation-action-plan', title: 'Our Reconciliation Action Plan', description: 'Our commitments to cultural learning, partnership and opportunity.' },
];

function compose(
  page: SitePage,
  parent?: { label: string; href?: string },
  banner?: Record<string, string>,
  options?: { includeBreadcrumbs?: boolean },
): SitePage {
  const includeBreadcrumbs = options?.includeBreadcrumbs ?? true;
  return {
    ...page,
    blocks: [
      ...(includeBreadcrumbs
        ? [{
          id: 'breadcrumbs',
          component: 'breadcrumbs',
          props: { currentLabel: page.title, parentLabel: parent?.label, parentHref: parent?.href },
        }]
        : []),
      {
        id: 'hero-banner',
        component: 'heroBanner',
        props: { heading: page.title, description: page.description, ...banner },
      },
      ...page.blocks.filter((block) => block.component !== 'hero'),
    ],
  };
}

export const pages: SitePage[] = [
  {
    ...home,
    blocks: homepageBlocks,
  },
  ...aboutPages.map((page) => compose(
    { ...page, blocks: [...aboutPageDetails[page.path] ?? [], ...aboutClosingBlocks] },
    page.path === about.path ? undefined : { label: 'About', href: about.path + '/' },
    aboutHeroBanners[page.path],
    { includeBreadcrumbs: !aboutPagesWithoutBreadcrumbs.has(page.path) },
  )),
  compose(
    { ...group, blocks: [...groupBlocks, ...aboutClosingBlocks] },
    { label: 'The IntoWork Group' },
    { ...groupHeroBanner },
  ),
  ...brandPages.map((page) => compose(page, { label: 'The IntoWork Group', href: group.path + '/' })),
  ...servicePages.map((page) => compose(
    { ...page, blocks: [...page.blocks, ...aboutClosingBlocks] },
    { label: 'What We Do', href: '/#what-we-do' },
    { ...page.heroBanner },
  )),
  ...serviceDetailPages.map((page) => {
    const category = servicePages.find((entry) => entry.path === page.categoryPath);
    return compose(
      { ...page, blocks: [...page.blocks, ...aboutClosingBlocks] },
      category ? { label: category.title, href: category.path + '/' } : { label: 'What We Do', href: '/#what-we-do' },
      { ...page.heroBanner },
    );
  }),
  ...initiativePages.map((page) => compose(
    {
      ...page,
      blocks: page.path === collectivePage.path ? page.blocks : [...page.blocks, ...aboutClosingBlocks],
    },
    { label: 'Initiatives' },
    page.heroBanner ? { ...page.heroBanner } : undefined,
  )),
  compose(contactPage),
  ...mediaHubPages.map((page) => compose(
    { ...page, blocks: [...page.blocks, ...aboutClosingBlocks] },
    { label: 'Media Hub' },
    page.heroBanner ? { ...page.heroBanner } : undefined,
  )),
];

function menuItem(id: string, label: string, href: string, parentId?: string): NavigationItem {
  return { id, label, href, parentId, openInNewTab: false };
}

function menuChildren(entries: PageSummary[], parentId: string): NavigationItem[] {
  return entries.map((page) => menuItem(page.path, page.title, page.path + '/', parentId));
}

export const primaryMenu: NavigationItem[] = [
  menuItem('nav-home', 'Home', '/'),
  menuItem('nav-about', 'About', about.path + '/'),
  ...menuChildren(aboutPages, 'nav-about'),
  menuItem('nav-group', 'The IntoWork Group', group.path + '/'),
  menuItem(group.path, group.title, group.path + '/', 'nav-group'),
  menuItem('nav-services', 'What We Do', '/#what-we-do'),
  ...servicePages.flatMap((category) => [
    menuItem(category.path, category.title, category.path + '/', 'nav-services'),
    ...serviceDetailPages
      .filter((detail) => detail.categoryPath === category.path)
      .map((detail) => menuItem(detail.path, detail.menuLabel, detail.path + '/', category.path)),
  ]),
  menuItem('nav-initiatives', 'Initiatives', '/initiatives/collective/'),
  ...menuChildren(initiativePages, 'nav-initiatives'),
  menuItem('nav-contact', 'Contact Us', contactPage.path + '/'),
  menuItem('nav-news', 'Media Hub', '/media-hub/media-releases/'),
  ...menuChildren(mediaHubPages, 'nav-news'),
];
