/**
 * Directory items copied verbatim from
 * `sites/intowork-demo/intowork-demo-backend/src/extensions/directory.ts` (the `items`
 * passed to `createDirectoryExtension`). The extension wrapper (id/name/version) is a
 * nobs-cms runtime concern and is not needed here; the items seed the `locations` collection.
 */

export interface DirectoryItem {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  location?: string;
  state?: string;
  postcode?: string;
  summary?: string;
  url?: string;
  phone?: string;
  email?: string;
  badge?: string;
  tags?: string[];
  meta?: Record<string, string>;
}

export const directoryItems: DirectoryItem[] = [
    {
      id: 'iw-melbourne-hq',
      title: 'IntoWork National Head Office',
      subtitle: 'Group Services & Apprenticeship Support',
      category: 'Apprenticeships',
      location: 'Melbourne',
      state: 'VIC',
      postcode: '3068',
      summary:
        'National headquarters supporting Australian Apprenticeship Support Network services, employer partnerships, and workforce programs.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'enquiries@intowork.com.au',
      badge: 'Head Office',
      tags: ['Apprenticeships', 'Employer Services', 'Wheelchair Accessible'],
      meta: { Hours: 'Mon–Fri 8:30am–5:00pm' },
    },
    {
      id: 'iw-geelong',
      title: 'Geelong Employment & Training Hub',
      subtitle: 'Workforce Australia & Career Coaching',
      category: 'Employment Services',
      location: 'Geelong',
      state: 'VIC',
      postcode: '3220',
      summary:
        'Tailored job readiness coaching, local employer connections, and accredited vocational pathways across Greater Geelong.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'geelong@intowork.com.au',
      tags: ['Job Seekers', 'Youth Programs', 'Walk-In Welcome'],
      meta: { Hours: 'Mon–Fri 9:00am–5:00pm' },
    },
    {
      id: 'iw-sydney',
      title: 'Sydney Metro Recruitment & RTO Centre',
      subtitle: 'Recruitment & Accredited Training',
      category: 'Training & RTO',
      location: 'Sydney',
      state: 'NSW',
      postcode: '2000',
      summary:
        'Nationally recognised training courses, traineeship placements, and specialist recruitment services for NSW employers.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'sydney@intowork.com.au',
      badge: 'RTO Campus',
      tags: ['Vocational Training', 'Traineeships', 'Hybrid Learning'],
      meta: { Hours: 'Mon–Fri 8:30am–5:00pm' },
    },
    {
      id: 'iw-brisbane',
      title: 'Brisbane Skills & Careers Centre',
      subtitle: 'Apprenticeships & Workforce Solutions',
      category: 'Apprenticeships',
      location: 'Brisbane',
      state: 'QLD',
      postcode: '4000',
      summary:
        'End-to-end apprentice mentoring, group training host employer support, and industry skills advisory across South East Queensland.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'brisbane@intowork.com.au',
      tags: ['Group Training', 'Mentoring', 'Trades'],
      meta: { Hours: 'Mon–Fri 8:30am–5:00pm' },
    },
    {
      id: 'iw-adelaide',
      title: 'Adelaide Community & Pathways Hub',
      subtitle: 'Community Support & Employment',
      category: 'Community Programs',
      location: 'Adelaide',
      state: 'SA',
      postcode: '5000',
      summary:
        'Inclusive employment pathways, disability employment support, and community training initiatives across South Australia.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'adelaide@intowork.com.au',
      tags: ['Inclusive Employment', 'Community', 'Accessibility'],
      meta: { Hours: 'Mon–Fri 9:00am–5:00pm' },
    },
    {
      id: 'iw-perth',
      title: 'Perth Workforce & Training Office',
      subtitle: 'Industry Training & Recruitment',
      category: 'Recruitment',
      location: 'Perth',
      state: 'WA',
      postcode: '6000',
      summary:
        'Specialist recruitment, labour hire, and vocational upskilling for Western Australian infrastructure, hospitality, and business sectors.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'perth@intowork.com.au',
      tags: ['Recruitment', 'Upskilling', 'Employer Support'],
      meta: { Hours: 'Mon–Fri 8:30am–5:00pm' },
    },
    {
      id: 'iw-hobart',
      title: 'Hobart Regional Support Centre',
      subtitle: 'Apprenticeships & Career Transition',
      category: 'Employment Services',
      location: 'Hobart',
      state: 'TAS',
      postcode: '7000',
      summary:
        'Dedicated career transition advice, local apprenticeship field officers, and regional workforce development across Tasmania.',
      url: '/contact',
      phone: '1300 468 696',
      email: 'hobart@intowork.com.au',
      tags: ['Regional', 'Career Transition', 'Field Officers'],
      meta: { Hours: 'Mon–Fri 9:00am–4:30pm' },
    },
];
