import { createBrandSlides } from './shared';
import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';
import { servicePages } from './service-pages';

const uploads = 'https://intowork.com.au/wp-content/uploads/';
const serviceImages = [
  'iStock-506483318.jpg', 'iStock-1329694377.jpg', 'iStock-1252338137.jpg',
  'iStock-1319991319.jpg', 'HERO-iStock-1189962383-edited.jpg',
];

const metrics = [
  ['2.6k', 'Staff across every state and territory.', '#b16d00', 'outline'],
  ['60k', 'Employers across Australia are part of our network.', '#be5012', 'outline'],
  ['100k', 'People receive employment, education or support services each year.', '#db261c', 'filled'],
] as const;

const press = [
  ['A Victorian student farmer earns a top award', 'Jorja Duffy balanced her Year 12 studies with work on two farms.', '2026/11/weeklytimesnow.svg'],
  ['Jorja Duffy recognised for agricultural training', 'AGA recognised the Thoona trainee for her achievements in agriculture and landscaping.', '2026/11/seymour-telegraph.png'],
  ['Skill Hire opens a central Bunbury office', 'The new office brings apprenticeship and employment support closer to South West employers and job seekers.', '2026/10/Business-News-logo.jpg'],
  ['ATTC recognised for opening trade pathways to women', 'The Future Lady Tradies awards recognised ATTC for helping women train and build careers in trades.', '2026/09/ATTC-women-in-trades-banner.jpg'],
  ['Riley Sullivan returns to his apprenticeship', 'Riley resumed work with support from his family and AGA after a kidney transplant.', '2026/09/Sentinel-Times.svg'],
  ['MRAEL receives Queensland skills funding', 'The Skilling Queenslanders for Work investment will help young people prepare for jobs in priority industries.', '2026/08/7news-logo.webp'],
] as const;

const newsPaths = [
  '2026/11/15/victorian-student-farmer-jorja-duffy-wins-top-award-while-working-across-two-farms/',
  '2026/11/15/young-farmer-jorja-duffy-wins-top-agriculture-awards/',
  '2026/10/14/skill-hire-opts-for-centralised-bunbury-location/',
  '2026/09/28/queensland-training-provider-recognised-for-helping-more-women-build-careers-in-the-trades/',
  '2026/09/22/3595/',
  '2026/08/24/mrael-receives-funding-boost-as-part-of-sqw-investment-in-jobs/',
];

const releases = [
  ['Angel plans her next step in Mackay', 'Parent Pathways helped Angel explore training and work options for her family.', 'one-step-at-a-time-angel-sets-her-sights-on-the-future'],
  ['Roofing apprentice earns recognition', 'Harry Lodge’s work in roof plumbing earned him Apprentice of the Year recognition.', 'high-praise-hard-work-pays-off-for-apprentice-of-the-year'],
  ['From hairdressing apprentice to employer', 'Michelle Bates reflects on building a career and supporting the next generation of hairdressers.', 'four-decades-from-apprentice-to-employer'],
  ['Tasmanian apprentices and trainees celebrated', 'Work & Training recognised vocational students and apprentices at its annual awards.', 'tasmanias-next-generation-of-skilled-workers-celebrated-at-work-training-awards'],
  ['Four awards for a school-based trainee', 'Suraiya was recognised at both her school graduation and the Skill Hire trainee awards.', 'four-awards-in-a-night-cap-suraiyas-school-based-traineeship-journey'],
  ['Tara helps students find the support they need', 'Tara Borrello draws on her own school experiences to help other learners.', 'full-circle-tara-gives-students-the-support-she-once-needed'],
] as const;

const brandSlides = createBrandSlides('home-group');
brandSlides.splice(12, 0, {
  id: 'home-group-brand-nextgen-skills',
  component: 'brandTile',
  props: {
    name: 'NextGen Skills',
    description: 'NextGen Skills trains plumbing and painting apprentices and provides trade courses in Western Australia.',
    logoUrl: uploads + '2025/01/NEXTGENSKILLS-Phase-3_CMYK_NonStandard.png',
    ctaHref: 'https://intowork.com.au/intoworkgroup/nextgen-skills/',
  },
});

export const homepageBlocks: LayoutBlockNode[] = [
  { id: 'home-banner', component: 'bigHeroBanner', props: {
    heading: 'Your Vibrant Future Starts Here',
    description: 'IntoWork is the leading national provider of Employment, Skills & Education, and Support services that support economic and social participation.',
    imageUrl: uploads + '2023/10/HERO-iStock-1189962383-edited.jpg',
    ctaLabel: 'About Us', ctaHref: '/about-the-intowork-group/',
  } },
  { id: 'home-services-anchor', component: 'richText', props: { html: '<div id="what-we-do"></div>' } },
  { id: 'home-services', component: 'navigationTiles', props: {
    heading: 'What We Do',
    items: servicePages.map((page, index) => ({
      title: page.title,
      href: page.path + '/',
      imageUrl: serviceImages[index] ? uploads + '2023/10/' + serviceImages[index] : undefined,
    })),
  } },
  { id: 'home-impact', component: 'grid', props: { gridRows: 1, gridColumns: 3 }, children: Object.fromEntries(
    metrics.map(([value, caption, circleColor, appearance], index) => [
      `column-${index + 1}`,
      [{ id: `home-impact-${index + 1}`, component: 'valueWheel', props: { value, caption, circleColor, appearance } }],
    ]),
  ) },
  { id: 'home-about', component: 'contentFeature', props: {
    badge: 'About Us', heading: 'National Presence, Local Delivery',
    description: 'IntoWork works with employers, industries and communities across Australia. Our local teams help people find employment, build skills and access support that fits their circumstances.',
    imageUrl: uploads + '2023/10/iStock-1398856664.jpg', imageAlt: 'A group of colleagues smiling together',
    ctaLabel: 'Explore more', ctaHref: '/about-the-intowork-group/', textSide: 'right',
  } },
  { id: 'home-news-heading', component: 'richText', props: { html: '<p>Latest News</p><h2>In the News</h2>' } },
  { id: 'home-news', component: 'basicTiles', props: {
    items: press.map(([heading, description, image], index) => ({
      heading, description, imageUrl: uploads + image, href: `https://intowork.com.au/${newsPaths[index]}`,
    })),
    ctaLabel: 'View more', ctaHref: '/media-hub/in-the-news/',
  } },
  { id: 'home-group', component: 'slider', props: { heading: 'The IntoWork Group' }, children: { slides: brandSlides } },
  { id: 'home-media', component: 'mediaTiles', props: {
    heading: 'Media Hub',
    items: releases.map(([title, description, slug], index) => ({
      title, description, icon: 'article',
      backgroundColor: ['#fcf4dd', '#fce7e9', '#fee8da'][Math.floor(index / 2)],
      href: `https://intowork.com.au/mediareleaseslist/${slug}/`,
    })),
  } },
  { id: 'home-stories', component: 'richText', props: { html: [
    '<h2>Real Stories</h2>',
    '<p>John describes how his sons explored different trades at school before one became a plumbing apprentice.</p>',
    '<p>Jake credits his experience with Interact Australia with helping him build confidence.</p>',
    '<p>Peter used IntoJobs Career Transition Assistance to explore a new career after decades in his previous field.</p>',
  ].join('') } },
  { id: 'contact-link', component: 'cta', props: {
    heading: 'Ready to get started?',
    description: 'Talk with IntoWork about employment, training and support for you or your business.',
    buttonLabel: 'Contact us now', buttonHref: '/contact-us/',
  } },
];
