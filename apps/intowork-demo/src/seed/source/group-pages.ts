import { intoworkBrands } from './shared';
import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';

export const groupPath = '/about-the-intowork-group';
export const groupTitle = "About The IntoWork Group";

export const groupHeroBanner = {
  imageUrl: "https://intowork.com.au/wp-content/uploads/2023/10/HERO-iStock-623606422-edited.jpg",
  contentAlignment: 'center',
  description: '',
} as const;

export const groupBlocks: LayoutBlockNode[] = [
  {
    id: 'group-introduction',
    component: 'richText',
    props: {
      html: "<p>IntoWork, established four decades ago, has grown into a national Group of Businesses offering a diverse range of services across five core areas:</p>\n<ul>\n<li>Apprenticeships and Traineeships</li>\n<li>Education, Training and Development</li>\n<li>Employment and Recruitment</li>\n<li>Transition and Career Advice</li>\n<li>Community Support Programs.</li>\n</ul>\n<p>Our businesses are united by a shared vision of creating ‘Vibrant Futures’ through the delivery of quality, responsive service and fostering strong local relationships within their communities.</p>\n<p>With a strategic blend of services, a localised approach, national partnerships, a strong values base and decades of experience, the IntoWork Group stands as a unique and dynamic organisation.</p>",
    },
  },
  ...[
  {
    "id": "group-brand-aga-1",
    "component": "brandTile",
    "props": {
      "name": "AGA",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
      "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/aga/"
    }
  },
  {
    "id": "group-brand-__trashed-2",
    "component": "brandTile",
    "props": {
      "name": "ATT",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
      "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/__trashed/"
    }
  },
  {
    "id": "group-brand-att-3",
    "component": "brandTile",
    "props": {
      "name": "Australian Trade Training College",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
      "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/att/"
    }
  },
  {
    "id": "group-brand-atcnb-4",
    "component": "brandTile",
    "props": {
      "name": "Australian Trade College North Brisbane",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
      "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/atcnb/"
    }
  },
  {
    "id": "group-brand-findstaff-5",
    "component": "brandTile",
    "props": {
      "name": "FindStaff",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
      "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/findstaff/"
    }
  },
  {
    "id": "group-brand-help-enterprises-6",
    "component": "brandTile",
    "props": {
      "name": "Help",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
      "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/help-enterprises/"
    }
  },
  {
    "id": "group-brand-interact-australia-7",
    "component": "brandTile",
    "props": {
      "name": "Interact Australia",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
      "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/interact-australia/"
    }
  },
  {
    "id": "group-brand-intojobs-2-8",
    "component": "brandTile",
    "props": {
      "name": "IntoJobs",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
      "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/intojobs-2/"
    }
  },
  {
    "id": "group-brand-itfe-9",
    "component": "brandTile",
    "props": {
      "name": "iTFE",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_iTFE.png",
      "description": "Institute of Training and Further Education (iTFE) was established in 1998 and is a Registered Training Organisation operating in VIC, NSW and QLD.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/itfe/"
    }
  },
  {
    "id": "group-brand-mas-national-10",
    "component": "brandTile",
    "props": {
      "name": "Mas National",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/MasNational_CMYKy.png",
      "description": "Mas National (Mas) delivers employment and apprenticeship support services across Australia. Mas partners with government, industry, employers, and individuals to facilitate apprenticeship sign-ups, provide targeted mentoring, and create workforce participation opportunities in all industries.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/mas-national/"
    }
  },
  {
    "id": "group-brand-mrael-11",
    "component": "brandTile",
    "props": {
      "name": "MRAEL",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/erererer.png",
      "description": "MRAEL is a Registered Training Organisation, Senior Vocational College and an Apprenticeship Network Provider in Queensland.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/mrael/"
    }
  },
  {
    "id": "group-brand-nara-training-assessing-12",
    "component": "brandTile",
    "props": {
      "name": "Nara Training & Assessing",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_Nara.png",
      "description": "Founded in 1997, Nara is a recognised and accredited training organisation based in Western Australia.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/nara-training-assessing/"
    }
  },
  {
    "id": "group-brand-skillhire-13",
    "component": "brandTile",
    "props": {
      "name": "Skill Hire",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png",
      "description": "Founded in 1992, Skill Hire is a Western Australian provider of education, training and employment solutions.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/skillhire/"
    }
  },
  {
    "id": "group-brand-work-training-14",
    "component": "brandTile",
    "props": {
      "name": "Work & Training",
      "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png",
      "description": "Work & Training provides apprenticeship and traineeship services, short term placements, professional recruitment services and is a Registered Training Organisation.",
      "ctaLabel": "Learn more",
      "ctaHref": "/intoworkgroup/work-training/"
    }
  }
] as LayoutBlockNode[],
];

export const brandPages = intoworkBrands.map((brand) => ({
  path: `/intoworkgroup/${brand.slug}`,
  title: brand.name,
  description: brand.description,
  blocks: [
    {
      id: 'brand-profile',
      component: 'informationTile',
      props: {
        heading: brand.name,
        description: brand.description,
        imageUrl: brand.imageUrl,
        ctaLabel: 'Visit website',
        ctaHref: brand.website,
      },
    },
  ] satisfies LayoutBlockNode[],
}));
