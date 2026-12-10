import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';

export interface ServiceHeroBanner {
  imageUrl: string;
  contentAlignment: 'center';
  description: string;
}

export interface ServicePageEntry {
  path: string;
  title: string;
  description: string;
  heroBanner: ServiceHeroBanner;
  blocks: LayoutBlockNode[];
}

export interface ServiceDetailPageEntry extends ServicePageEntry {
  categoryPath: string;
  menuLabel: string;
}

export const servicePages: ServicePageEntry[] = [
  {
    "path": "/whatwedo_cat/apprenticeships-traineeships",
    "title": "Apprenticeships & Traineeships",
    "description": "Earn a wage, develop practical skills and work towards a qualification with support along the way.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2024/02/ApprenticeshipsTraineeships.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "cat-apprenticeships-traineeships-cards",
        "component": "basicTiles",
        "props": {
          "items": [
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-AASN-edited.jpg",
              "imageAlt": "Australian Apprenticeship Support Services",
              "heading": "Australian Apprenticeship Support Services",
              "description": "",
              "href": "/whatwedo_intowork/australian-apprenticeship-support-network/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1177351202.jpg",
              "imageAlt": "Apprentice and Employment Service (previously GTO)",
              "heading": "Apprentice and Employment Service (previously GTO)",
              "description": "",
              "href": "/whatwedo_intowork/apprentice-employment-organisation-previously-gto/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1438376739-OUT.jpg",
              "imageAlt": "Women in Trades",
              "heading": "Women in Trades",
              "description": "",
              "href": "/whatwedo_intowork/women-in-trades/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_cat/community-support",
    "title": "Community Support",
    "description": "Explore programs that help people build independence, participate in their community and prepare for work.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/hero-MicrosoftTeams-image-44-e1714450399110.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "cat-community-support-cards",
        "component": "basicTiles",
        "props": {
          "items": [
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1347212805.jpg",
              "imageAlt": "Support for people living with a disability",
              "heading": "Support for people living with a disability",
              "description": "",
              "href": "/whatwedo_intowork/community-support-services/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1417515933.jpg",
              "imageAlt": "First Nations Programs",
              "heading": "First Nations Programs",
              "description": "",
              "href": "/whatwedo_intowork/first-nations-programs/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1190216886.jpg",
              "imageAlt": "Youth at Risk Programs",
              "heading": "Youth at Risk Programs",
              "description": "",
              "href": "/whatwedo_intowork/youth-at-risk-programs/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_cat/education-skills-and-training",
    "title": "Education, Skills and Training",
    "description": "Find practical learning options for school students, job seekers and people building skills at work.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/iStock-1252338137.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "cat-education-skills-and-training-cards",
        "component": "basicTiles",
        "props": {
          "items": [
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-MicrosoftTeams-image-47.jpg",
              "imageAlt": "Language, Literacy, Numeracy, and Digital skills",
              "heading": "Language, Literacy, Numeracy, and Digital skills",
              "description": "",
              "href": "/whatwedo_intowork/adult-literacy-foundation-skills/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-860943134-e1714450613770.jpg",
              "imageAlt": "Pre-employment Programs",
              "heading": "Pre-employment Programs",
              "description": "",
              "href": "/whatwedo_intowork/pre-employment-programs/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1094465614.jpg",
              "imageAlt": "Registered Training Organisation",
              "heading": "Registered Training Organisation",
              "description": "",
              "href": "/whatwedo_intowork/registered-training-organisation/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/outATP-8034__-_group_of_trade_students.jpg",
              "imageAlt": "Secondary Education",
              "heading": "Secondary Education",
              "description": "",
              "href": "/whatwedo_intowork/secondary-education/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1176953928.jpg",
              "imageAlt": "Vocational Education and Training",
              "heading": "Vocational Education and Training",
              "description": "",
              "href": "/whatwedo_intowork/vocational-education-and-training/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_cat/employment-recruitment",
    "title": "Employment & Recruitment",
    "description": "Find support to prepare for work or recruit people for permanent and short-term roles.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/iStock-1319991319.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "cat-employment-recruitment-cards",
        "component": "basicTiles",
        "props": {
          "items": [
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1323530651-e1714450792198.jpg",
              "imageAlt": "Disability Employment Services",
              "heading": "Disability Employment Services",
              "description": "",
              "href": "/whatwedo_intowork/disability-employment-services/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-609072850-e1714450831453.jpg",
              "imageAlt": "Permanent Recruitment / Executive Search",
              "heading": "Permanent Recruitment / Executive Search",
              "description": "",
              "href": "/whatwedo_intowork/permanent-recruitment-executive-search/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-890270826-e1714450963553.jpg",
              "imageAlt": "Short Term Placements / Labour Hire",
              "heading": "Short Term Placements / Labour Hire",
              "description": "",
              "href": "/whatwedo_intowork/short-term-placements-labour-hire/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-693340304-e1714451020226.jpg",
              "imageAlt": "Workforce Australia Programs",
              "heading": "Workforce Australia Programs",
              "description": "",
              "href": "/whatwedo_intowork/workforce-australia-programs/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_cat/transition-career-advice",
    "title": "Transition & Career Advice",
    "description": "Work out your next career move with practical advice about skills, training and employment.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/iStock-1488289673.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "cat-transition-career-advice-cards",
        "component": "basicTiles",
        "props": {
          "items": [
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1189962383-edited.jpg",
              "imageAlt": "Career Advice",
              "heading": "Career Advice",
              "description": "",
              "href": "/whatwedo_intowork/career-advice/"
            },
            {
              "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/Career-Transition-Assistance-Here-e1714451091442.jpg",
              "imageAlt": "Mature Age Programs",
              "heading": "Mature Age Programs",
              "description": "",
              "href": "/whatwedo_intowork/mature-age-programs/"
            }
          ]
        }
      }
    ]
  }
];

export const serviceDetailPages: ServiceDetailPageEntry[] = [
  {
    "path": "/whatwedo_intowork/australian-apprenticeship-support-network",
    "categoryPath": "/whatwedo_cat/apprenticeships-traineeships",
    "title": "Australian Apprenticeship Support Services",
    "menuLabel": "Australian Apprenticeship Support Services",
    "description": "Australian Apprenticeship Support Services services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-AASN-edited.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "australian-apprenticeship-support-network-body",
        "component": "richText",
        "props": {
          "html": "<p><strong>Your local apprenticeship, traineeship and employment experts</strong></p>\n<p>Mas National (Mas), proudly part of the IntoWork Group, has been delivering employment and apprenticeship support services across Australia for over 25 years. We’re contracted by the Australian Government, and partner with industry, employers, individuals and other stakeholders to facilitate apprenticeship sign-ups, deliver targeted mentoring and to create workforce participation opportunities, across all industries under the new Australian Apprenticeship Support Services program.</p>\n\n<p><strong>What is the Australian Apprenticeship Support Services?</strong></p>\n<p>The Australian Government’s new model for Australian Apprenticeship Support Services will deliver strengthened support for apprentices who are at the highest risk of non-completion. This will deliver on the Government’s Jobs and Skills Summit commitments to explore options to improve apprenticeship support services and drive-up completions.</p>\n<p>Mas will work in collaboration with organisations across five states and territories including; New South Wales, Australian Capital Territory, Queensland, South Australia and Tasmania to provide employment and business support as an approved Apprentice Connect Australia Provider.</p>\n<p><strong> </strong></p>\n<p><strong>What is an Apprentice Connect Australia Provider?</strong></p>\n<p>As one of the nine Apprentice Connect Providers, Mas will continue to help apprentices, trainees and employers to better navigate the trainee and apprentice system in Australia. This includes being the first point of contact to provide information, support and advice to apprentices, trainees and employers throughout the process.</p>\n<p>To find out more about the Australian Apprenticeship Support Services and how Mas National can help you, visit <a href=\"http://www.masnational.com.au/\">masnational.com.au</a>.</p>\n<p><img fetchpriority=\"high\" class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MasNational_AASS_CMYKpng.png\" alt=\"\" /></p>"
        }
      },
      {
        "id": "australian-apprenticeship-support-network-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "australian-apprenticeship-support-network-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Barber-Square.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "australian-apprenticeship-support-network-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Agriculture.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "australian-apprenticeship-support-network-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Mining-FLIPPED.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "australian-apprenticeship-support-network-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Switch-to-Mas.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "australian-apprenticeship-support-network-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "australian-apprenticeship-support-network-brand-aga-1",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "australian-apprenticeship-support-network-brand-mas-national-2",
        "component": "brandTile",
        "props": {
          "name": "Mas National",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/MasNational_CMYKy.png",
          "description": "Mas National (Mas) delivers employment and apprenticeship support services across Australia. Mas partners with government, industry, employers, and individuals to facilitate apprenticeship sign-ups, provide targeted mentoring, and create workforce participation opportunities in all industries.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://masnational.com.au/"
        }
      },
      {
        "id": "australian-apprenticeship-support-network-brand-mrael-3",
        "component": "brandTile",
        "props": {
          "name": "MRAEL",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/erererer.png",
          "description": "MRAEL is a Registered Training Organisation, Senior Vocational College and an Apprenticeship Network Provider in Queensland.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.mrael.com.au/"
        }
      },
      {
        "id": "australian-apprenticeship-support-network-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "AGA celebrates three years as a Certified Social Trader",
              "description": "AGA celebrates three years as a Certified Social Trader AGA, part of the IntoWork Group, has kept its position as an innovative and effective Apprentice and Employment Services (AES) by achieving three years as a registered social enterprise, certified by Social Traders. Social Traders offer Australia’s only social enterprise certification and aim to create a more inclusive and equitable Australia through three key pillars: […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/aga-celebrates-three-years-as-a-certified-social-trader/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/apprentice-employment-organisation-previously-gto",
    "categoryPath": "/whatwedo_cat/apprenticeships-traineeships",
    "title": "Apprentice and Employment Service (previously GTO)",
    "menuLabel": "Apprentice and Employment Service (previously GTO)",
    "description": "Apprentice and Employment Service (previously GTO) services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-519123038.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "apprentice-employment-organisation-previously-gto-body",
        "component": "richText",
        "props": {
          "html": "<h4><strong>From building your future to delivering workforce employment solutions</strong></h4>\n<p>If you’re considering an Apprenticeship or Traineeship, or if you’re a business looking to hire one, we’re here to help. </p>\n<p>With six dedicated Apprentice and Employment Services (AES) specialising in apprentice and trainee employment, you’re bound to find what you’re looking for with us.</p>\n<p><strong>Benefits for apprentices and trainees:</strong></p>\n<ul>\n<li>Obtain a Nationally Recognised Qualification in your chosen career</li>\n<li>Earn a wage while you gain valuable skills and on-the-job experience</li>\n<li>Receive expert training from skilled tradespeople at the top of their game</li>\n<li>Enjoy job security throughout the duration of your Apprenticeship or Traineeship</li>\n<li>Receive specialised coaching, mentoring and wellbeing support throughout training and beyond</li>\n<li>Benefit from excellent job prospects upon completion of your Apprenticeship or Traineeship</li>\n</ul>\n<p><strong>Benefits for employers:</strong></p>\n<ul>\n<li>Access cost-effective employment solutions tailored to your business needs</li>\n<li>Choose from short- or long-term apprentices or trainees</li>\n<li>We handle all recruitment, employment, salary, training and induction requirements</li>\n<li>Customised training to suit the needs of your business</li>\n<li>receive ongoing support and mentoring for both you and your apprentice or trainee </li>\n<li>If your business needs change, we’ll find an alternative placement for the apprentice or trainee</li>\n<li>Enjoy more time to focus on running and growing your business </li>\n</ul>\n\n<h5><strong>Flexible and cost-effective in-house Apprentice Management Program</strong></h5>\n<p>Our Apprenticeship Management Program is the ideal solution for employers who prefer to manage their apprentices and trainees in-house but would like access to help if they need it. You can use this service during busy periods or when your administrative staff are on leave.</p>\n<p>This program is a cost-effective and stress-free way to make sure your apprentices and trainees are always looked after.</p>\n<p><strong>The key benefits:</strong></p>\n<p><strong>Flexibility – </strong>Choose the services you need from us and leave out those you don’t. We can facilitate recruitment, selection, retention, performance, training and apprentice and trainee wellbeing.</p>\n<p><strong>Financial benefits – </strong>As the legal employer of your apprentices and trainees, you accept ownership of all legal responsibilities such as recruitment and payroll, and you also receive any requisite government financial incentives.</p>\n<p><strong>Support</strong> <strong>when you need it – </strong>Access best practice apprentice and trainee management strategies, and receive ongoing support and assistance from us.</p>\n<p><strong>No contracts – </strong>There are no contracts or obligations to us, and you can use the AMP service for as long as you need and cancel with one month’s notice.</p>\n<p><strong>Peace of mind – </strong>By using our Apprentice Management Program, we’ll be there to support your organisation every step of the way.</p>\n\n<p><strong>To find out more, contact one of our AES’:</strong></p>\n\n<p><a href=\"https://www.aga.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA is a not-for-profit Apprentice Employment Service that service Victoria and South Australia.</p>\n\n<p><a href=\"https://intowork.com.au/wp-content/uploads/2023/09/HTN_CMYK_Approved.svg\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/HTN_CMYK_Approved.svg\" alt=\"\" /></a></p>\n<p>HTN is a not-for-profit Apprentice and Employment Service (AES) that specialises in hospitality, food services and tourism businesses and operates in New South Wales and ACT.</p>\n\n<p><a href=\"https://intowork.com.au/wp-content/uploads/2023/09/MRAEL_Logo_CMYK.svg\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MRAEL_Logo_CMYK.svg\" alt=\"\" /></a></p>\n<p>MRAEL is a not-for-profit Apprentice and Employment Service (AES) that services Queensland.</p>\n<p><a href=\"https://skillhire.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire is a not-for-profit Apprentice and Employment Service (AES) that services Western Australia.</p>\n<p><a href=\"https://workandtraining.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png\" alt=\"\" /></a></p>\n<p>Work &amp; Training is a not-for-profit Apprentice and Employment Service (AES) that services Tasmania.</p>"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "apprentice-employment-organisation-previously-gto-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1430147123.jpg",
                "alt": "Welding",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "apprentice-employment-organisation-previously-gto-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1176953928-1.jpg",
                "alt": "Education Support",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "apprentice-employment-organisation-previously-gto-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-602319074.jpg",
                "alt": "Community Support",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "apprentice-employment-organisation-previously-gto-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1223955323.jpg",
                "alt": "Carpenter",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "apprentice-employment-organisation-previously-gto-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/women-in-trades",
    "categoryPath": "/whatwedo_cat/apprenticeships-traineeships",
    "title": "Women in Trades",
    "menuLabel": "Women in Trades",
    "description": "Women in Trades services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1304139604-e1714451328141.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "women-in-trades-body",
        "component": "richText",
        "props": {
          "html": "<h4>Building an Inclusive Workforce</h4>\n<p>We’re dedicated to promoting workplace diversity and are committed to increasing workforce participation for women across the various industries we work in. </p>\n<p>We offer a range of programs designed to support women into traditionally male-dominated trade career pathways by creating new opportunities in both established and emerging sectors. This includes introducing pre-school leavers to trade careers and pre-apprenticeship programs; to advice and mentoring for mid-career women to transition into new careers in trades.</p>\n<p>Some of the great programs we offer are:</p>\n<p><b>Women in Trades Pre-Apprenticeship</b> is a multi-Industry project supported by the Victorian Department of Education and Training – Apprenticeships Victoria that aims to provide female participants with the opportunity to have a hands-on trial of a range of vocational trade occupations over 6 to12 weeks. <a href=\"https://www.aga.com.au/women-in-trades/\" target=\"_blank\" rel=\"noopener\">AGA</a> delivers the Women in Trades initiative on behalf of the Apprentice Employment Network (AEN) in Victoria.</p>\n<p><b>Connecting Women to Trades</b> provides culturally &amp; linguistically diverse women across Sydney with access to crucial career advice and pre-employment support, to support them develop confidence, independence and employability skills to start a career in trades. This program is delivered by <a href=\"https://masnational.com.au/connecting-women-to-trades-program/\" target=\"_blank\" rel=\"noopener\">Mas National</a>.</p>\n<p><b>Women in Trades Mentoring Program</b> provides access to trades industry support, networking events, podcasts and webinars, monthly check-ins, and our mentor platform. This program is delivered by <a href=\"https://masnational.com.au/girls-can-trade-up-mentoring-program/\" target=\"_blank\" rel=\"noopener\">Mas Nataional</a> helps women thrive in their trade career.</p>\n<p><strong>Women in Trades Gateway Services</strong> is a tailored program delivered by <a href=\"https://masnational.com.au/mas-mates/\" target=\"_blank\" rel=\"noopener\">Mas National</a> to provide female participants with one-on-one career advice and support. The aim is to help each participant explore careers in non-traditional fields. Our qualified Career Advisors will help map out a pathway to your dream trade career and link you in with programs to offer ongoing support to ensure you success in your chosen field.</p>\n\n<p><strong>Contact us to find out more:</strong></p>\n<p><a href=\"https://www.aga.com.au/women-in-trades/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA offers Trade Pre-Apprenticeships in Victoria.</p>\n\n<p><a href=\"https://masnational.com.au/women-in-trades/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MasNational_CMYK-300x114.png\" alt=\"\" /></a></p>\n<p>Mas provides a range of programs to support women in trades.</p>"
        }
      },
      {
        "id": "women-in-trades-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "women-in-trades-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/plumbing.jpg",
                "alt": "AGA Women in Trades",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "women-in-trades-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/AGA_CaseyHolt-11.jpg",
                "alt": "Women in Trades",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "women-in-trades-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Welding.jpg",
                "alt": "Women in Trades Welding",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "women-in-trades-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/MasNational_ApprenticeoftheYear-17.jpg",
                "alt": "Women in Trades",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "women-in-trades-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "women-in-trades-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "women-in-trades-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "women-in-trades-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "women-in-trades-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "women-in-trades-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "women-in-trades-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "women-in-trades-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "women-in-trades-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "women-in-trades-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "AGA celebrates three years as a Certified Social Trader",
              "description": "AGA celebrates three years as a Certified Social Trader AGA, part of the IntoWork Group, has kept its position as an innovative and effective Apprentice and Employment Services (AES) by achieving three years as a registered social enterprise, certified by Social Traders. Social Traders offer Australia’s only social enterprise certification and aim to create a more inclusive and equitable Australia through three key pillars: […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/aga-celebrates-three-years-as-a-certified-social-trader/"
            },
            {
              "icon": "article",
              "title": "AGA Leads the Way in female representation in trades",
              "description": "AGA Leads the Way in female representation in trades AGA, part of the IntoWork Group, is leading the way for women in trades, with 12.6 per cent of its building and construction apprentices being women compared to the industry average of less than 3 per cent1. With women in trades historically being underrepresented in the industry, AGA has delivered programs such as Solar Apprenticeships […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/aga-leads-the-way-in-female-representation-in-trades/"
            },
            {
              "icon": "article",
              "title": "WA Woman blasting through barriers",
              "description": "WA Woman blasting through barriers It’s fair to say Industrial Spray Painter and Blasting apprentice Jasmine Stewart is not your stereotypical tradie. In fact, she’s believed to be just one of two women in the industry in Western Australia. Standing at 5”3 and with no prior trades experience, she was told during an initial interview that “most don’t last.” This […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/wa-woman-blasting-through-barriers-2/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/community-support-services",
    "categoryPath": "/whatwedo_cat/community-support",
    "title": "Support for people living with a disability",
    "menuLabel": "Support for people living with a disability",
    "description": "Support for people living with a disability services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1533459321.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "community-support-services-body",
        "component": "richText",
        "props": {
          "html": "<h4>Support, delivered your way — everyday </h4>\n<p>Interact Australia works to promote social inclusion, health and wellbeing, by empowering people to choose how they achieve their full potential.</p>\n<p>The company has forged their reputation, since opening in 1991, as a successful not-for-profit, delivering individualised, person-centred support to people living with a disability. </p>\n<p>Because of their vast connections across South Australia, Victoria, New South Wales, Queensland and Tasmania, Interact Australia boasts on-the-ground local knowledge, experience, resources, infrastructure and capabilities — meaning they deliver the best outcomes specific to each person.</p>\n<p>Delivering the National Insurance Disability Scheme (NDIS), Interact Australia supports people with a permanent and significant disability by giving them access to the support and services they need to enjoy life.</p>\n<p>Everyone on the scheme has a plan listing their goals and funding. These goals are different in every case, but some goals could include getting and keeping a job, making friends or participating in local community activities. </p>\n<p>NDIS participants control the support they receive, when they receive it and who provides it.</p>\n<p><span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">Interact Australia is also a<strong> leading panel provider for traffic accident and workplace injury services</strong> across Queensland (NIISQ), New South Wales (iCare), and Victoria (TAC).</span></p>\n<p><strong>Contact Interact Australia to find out more:</strong></p>\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/Asset-2-8-1-300x108.png\" alt=\"\" /></p>\n\n<p>At IntoWork, we’re proud to have Help – a distinguished Queensland-based social enterprise – join our team in 2024. Together, we’re committed to empowering people with disabilities to lead fulfilling and independent lives.</p>\n<p>With over 50 years of experience, Help has cultivated an integrated network of services that provides individuals with disabilities the essentials, routine, and challenges they need to thrive. Whether it’s securing meaningful employment, pursuing learning opportunities, finding suitable living arrangements, or engaging in community activities, Help works hand-in-hand with each person to achieve their unique goals.</p>\n<p>Our success is bolstered by a combination of social enterprise businesses, strategic organisational partnerships, and dedicated service streams, including Inclusive Employment Australia and the National Disability Insurance Scheme (NDIS).</p>\n<p><strong>Contact Help to find out more:</strong></p>\n<p><a href=\"https://www.help.org.au/\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/HELPIW_lockup_CMYK_NONSTANDARD-01-1-300x141.png\" alt=\"\" /></a></p>"
        }
      },
      {
        "id": "community-support-services-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "community-support-services-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/JuniorInteract.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "community-support-services-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/DSC7012.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "community-support-services-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/20161215_130007_resized.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "community-support-services-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Hopeworks-photo.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "community-support-services-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "community-support-services-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "community-support-services-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "community-support-services-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "community-support-services-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "community-support-services-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "community-support-services-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "community-support-services-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "community-support-services-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "community-support-services-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/first-nations-programs",
    "categoryPath": "/whatwedo_cat/community-support",
    "title": "First Nations Programs",
    "menuLabel": "First Nations Programs",
    "description": "First Nations Programs services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1225018501-e1714450457329.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "first-nations-programs-body",
        "component": "richText",
        "props": {
          "html": "<p>The IntoWork Group delivers a number of programs to support First Nations peoples across Australia. The programs are culturally safe and appropriate to reflect the specific needs of First Nations People. They aim to enhance community wellbeing, improve liveability and boost employment outcomes.</p>\n<p><strong>Some of the great programs we offer:</strong></p>\n<h5>Fit 4 Work</h5>\n<p>Fit 4 Work is a free initiative designed to support First Nations peoples in improving their health and finding employment. The program offers:</p>\n<ul>\n<li>Access to interactive workshops that cover a range of topics related to health, wellbeing and employment readiness.</li>\n<li>Sports activities that promoting physical fitness and teamwork</li>\n<li>Bespoke accredited training tailored to each participant’s employment goals, providing them with valuable skills and qualifications.</li>\n<li>Career Exploration and gaining insights into different industries through networking events and employer meet-ups.</li>\n<li>Continuous mentoring and support, making sure participants have the guidance they need to succeed.</li>\n</ul>\n<p>The Fit 4 Work program is designed to support unemployed, non-active First Nations individuals aged 16-24 years in South Australia. By addressing poor physical activity levels and promoting movement opportunities, the program aims to enhance community wellbeing, improve liveability, and boost economic productivity.</p>\n<h5>Pre-placement Program – Moving the Mob</h5>\n<p>Powered by MRAEL through IntoJobs, Moving the Mob has been co-designed with First Nations Program Facilitators to provide support and assistance specific to the needs of unemployed First Nations people, in a culturally safe environment. The program covers personal and employment-related goal setting and skills around money management, health and wellbeing, work readiness, local labour market information and access to further accredited training based on each participants needs.</p>\n<h5 class=\"page-title\">Indigenous Advancement Literacy Program (IALP)</h5>\n<p>IALP is a free program for Tasmanian Aboriginal and Torres Strait Islander community members to develop language, literacy and numeracy skills, along with employability skills to support transition to employment. Training and assistance through IALP is tailored to individual needs and interests.</p>\n<p>Program covers:</p>\n<ul>\n<li>Resume writing and job applications</li>\n<li>Confidence and preparation for job interviews</li>\n<li>Help with school work or other education</li>\n<li>Reading, writing and maths</li>\n<li>Computer literacy</li>\n</ul>\n\n<p><strong>For more information, contact:</strong></p>\n<p><a href=\"https://masnational.com.au/mas-transition/fit-4-work/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MasNational_CMYK-300x114.png\" alt=\"\" /></a></p>\n<p>Mas delivers the Fit 4 Work program in South Australia.</p>\n<p><a href=\"https://www.mrael.com.au/moving-the-mob-program-a-success/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MRAEL_Logo_CMYK.svg\" alt=\"\" /></a></p>\n<p>MRAEL, through <a href=\"http://www.intojobs.com.au\" target=\"_blank\" rel=\"noopener\">IntoJobs</a>, delivers the Moving the Mob pre-placement program in Queensland.</p>\n<p><a href=\"https://www.workandtraining.com.au/program-partners/indigenous-advancement-literacy-program-ialp/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png\" alt=\"\" /></a></p>\n<p>Work &amp; Training deliver the Indigenous Advancement Literacy Program in Tasmania.</p>"
        }
      },
      {
        "id": "first-nations-programs-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "first-nations-programs-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Bunnings_Week4-3.jpeg",
                "alt": "Fit 4 Work",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "first-nations-programs-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Week-6-Cricket-17.jpg",
                "alt": "Fit 4 Work",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "first-nations-programs-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/IMG_3945.jpg",
                "alt": "Moving the Mob",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "first-nations-programs-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/IMG_3920.jpeg",
                "alt": "Moving the Mob",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "first-nations-programs-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "first-nations-programs-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "first-nations-programs-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "first-nations-programs-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "first-nations-programs-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/youth-at-risk-programs",
    "categoryPath": "/whatwedo_cat/community-support",
    "title": "Youth at Risk Programs",
    "menuLabel": "Youth at Risk Programs",
    "description": "Youth at Risk Programs services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/RIDE-FLIPPED-e1714450489878.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "youth-at-risk-programs-body",
        "component": "richText",
        "props": {
          "html": "<h4>An Innovative Approach to Youth Engagement</h4>\n<p>We’ve designed and deliver several programs aimed at supporting young people who are at risk of becoming marginalised. These free programs are run by passionate teams who work with individuals to overcome barriers and help them re-engage with their community, re-enter schooling, or find and keep jobs. All of our programs have four key themes — skills development, mentorship and support, access to employment and training opportunities, and community support.</p>\n<p><strong>Some of the great programs we offer young people are:</strong></p>\n<h5>Youth Housing and Reintegration Service (YHARS)</h5>\n<p>This program supports people aged 12 to 21 years old living in Rockhampton and central Queensland who are unhoused or at risk of becoming unhoused. This confidential program offers support on a range of key life domains to help the individual build a positive lifestyle in their community.</p>\n<h5>Workforce Australia’s Transition to Work</h5>\n<p>This program helps individuals aged 15 to 24 develop practical skills for employment. Through mentoring, participants will gain the skills needed to find suitable jobs, connect with local education, support services and access real-world work experience opportunities in their area. Funded by the Australian Government’s Safer Communities Fund, this program is available in North East Melbourne, plus Albany and Northam in WA.</p>\n<h5>CYCLE</h5>\n<p><span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">Funded by the Australian Government’s Safer Communities Fund, this program engages young individuals aged 12-21 in the Rockhampton and Livingston areas who are either unhoused or at risk of homelessness, in a hands-on experience restoring mountain bike trails. CTC delivers this on behalf of MRAEL.</span></p>\n\n<p><strong>For more information, contact:</strong></p>\n<p><a href=\"https://www.aga.com.au/flip-my-ride/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA delivers Youth at Risk in Melbourne with the <a href=\"https://www.aga.com.au/flip-my-ride/\" target=\"_blank\" rel=\"noopener\">Flip My Ride</a> program and <a href=\"https://www.aga.com.au/transition-to-work/\" target=\"_blank\" rel=\"noopener\">Workforce Australia’s Transition to Work Program</a>.</p>\n<p><a href=\"https://skillhire.com.au/training/transition-to-work/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire delivers <a href=\"https://www.aga.com.au/transition-to-work/\" target=\"_blank\" rel=\"noopener\">Workforce Australia’s Transition to Work Program</a> in Albany and Northam in WA.</p>\n<p><a href=\"https://www.mrael.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MRAEL_Logo_CMYK.svg\" alt=\"\" /></a></p>\n<p>MRAEL offers the CYCLE program which is delivered by CTC in the Rockhapton and Livingston areas.</p>"
        }
      },
      {
        "id": "youth-at-risk-programs-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 3
        },
        "children": {
          "column-1": [
            {
              "id": "youth-at-risk-programs-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Bike-Trails-1.jpg",
                "alt": "Mas TRAILS",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "youth-at-risk-programs-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/PXL_20221207_234340518.MP_.jpg",
                "alt": "AGA Flip My Ride",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "youth-at-risk-programs-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/TtW-Kacey.jpg",
                "alt": "Transition to Work",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "youth-at-risk-programs-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "youth-at-risk-programs-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "AGA celebrates three years as a Certified Social Trader",
              "description": "AGA celebrates three years as a Certified Social Trader AGA, part of the IntoWork Group, has kept its position as an innovative and effective Apprentice and Employment Services (AES) by achieving three years as a registered social enterprise, certified by Social Traders. Social Traders offer Australia’s only social enterprise certification and aim to create a more inclusive and equitable Australia through three key pillars: […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/aga-celebrates-three-years-as-a-certified-social-trader/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/adult-literacy-foundation-skills",
    "categoryPath": "/whatwedo_cat/education-skills-and-training",
    "title": "Language, Literacy, Numeracy, and Digital skills",
    "menuLabel": "Language, Literacy, Numeracy, and Digital skills",
    "description": "Language, Literacy, Numeracy, and Digital skills services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-MicrosoftTeams-image-47.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "adult-literacy-foundation-skills-body",
        "component": "richText",
        "props": {
          "html": "<h4>Language, Literacy, Numeracy and Digital skills (LLND)</h4>\n<p>Through our various services, including our Apprentice and Employment Services (AES), Registered Training Organisations (RTO’s), Australian Apprenticeship Support Network (AASS), Workforce Australia and Transition to Work programs, our teams conduct assessments to determine additional supports individuals may need to embark on the training or employment of their choice.</p>\n<p>Our RTO’s also conduct LLND training to upskill and prepare people for their chosen training and employment pathways.</p>\n\n<h4>Workplace Literacy Programs</h4>\n<p>Literacy skills development is a lifelong process. Work &amp; Training has been delivering workplace literacy programs in Tasmania since 2009 to help businesses upskill staff and meet the evolving demands of the modern workplace.</p>\n<p>Statistics show Tasmania has a higher rate of low-level literacy compared to other states and territories in Australia. </p>\n<p>By participating in this program, you not only address the issue of low-level literacy, you also empower your employees with the necessary skills to thrive in their roles.</p>\n<p>Our tailored workplace literacy program has lots of benefits:</p>\n<ul>\n<li>Improve the completion and quality of documentation, enhancing efficiency in record keeping</li>\n<li>Increased ability to measure and perform calculations, reducing wasted materials and time, leading to cost savings for your business</li>\n<li>Focus on improving ability to locate information, read specifications, and solve problems effectively</li>\n<li>Enhance skills in Information and Communication Technology (ICT)</li>\n<li>Boost confidence and ability to complete tasks to a high standard</li>\n</ul>\n<p>Visit Work &amp; Training to find out more today:</p>\n<p><a href=\"https://www.workandtraining.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png\" alt=\"\" /></a></p>"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "adult-literacy-foundation-skills-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/pre-employment-programs",
    "categoryPath": "/whatwedo_cat/education-skills-and-training",
    "title": "Pre-employment Programs",
    "menuLabel": "Pre-employment Programs",
    "description": "Pre-employment Programs services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-860943134-e1714450613770.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "pre-employment-programs-body",
        "component": "richText",
        "props": {
          "html": "<h4>Preparing for employment</h4>\n<p>The IntoWork Group delivers pre-employment programs to support individuals on their journey into the workforce. These programs provide basic training in various topics, equipping participants with essential skills for entry-level roles and meeting mandatory requirements. </p>\n<p>Our programs provide a supportive environment for individuals to grow and thrive in their chosen career path – whether they’re acquiring foundational skills or pursuing higher-level qualifications.</p>\n<p>Our programs cater to various individuals, including:</p>\n<ul>\n<li>New job seekers</li>\n<li>People living with disabilities seeking employment opportunities</li>\n<li>Tertiary students looking for flexible casual employment</li>\n<li>Individuals seeking a career change</li>\n<li>Those currently working in industries without formal training</li>\n</ul>\n<p>By participating in a pre-employment program, individuals gain the necessary knowledge and skills to kick-start their careers or make a successful transition into a new field. </p>\n<p>Take the first step towards a rewarding career – contact us today. </p>"
        }
      },
      {
        "id": "pre-employment-programs-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "pre-employment-programs-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "pre-employment-programs-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "pre-employment-programs-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "pre-employment-programs-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "AGA celebrates three years as a Certified Social Trader",
              "description": "AGA celebrates three years as a Certified Social Trader AGA, part of the IntoWork Group, has kept its position as an innovative and effective Apprentice and Employment Services (AES) by achieving three years as a registered social enterprise, certified by Social Traders. Social Traders offer Australia’s only social enterprise certification and aim to create a more inclusive and equitable Australia through three key pillars: […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/aga-celebrates-three-years-as-a-certified-social-trader/"
            },
            {
              "icon": "article",
              "title": "AGA Leads the Way in female representation in trades",
              "description": "AGA Leads the Way in female representation in trades AGA, part of the IntoWork Group, is leading the way for women in trades, with 12.6 per cent of its building and construction apprentices being women compared to the industry average of less than 3 per cent1. With women in trades historically being underrepresented in the industry, AGA has delivered programs such as Solar Apprenticeships […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/aga-leads-the-way-in-female-representation-in-trades/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/registered-training-organisation",
    "categoryPath": "/whatwedo_cat/education-skills-and-training",
    "title": "Registered Training Organisation",
    "menuLabel": "Registered Training Organisation",
    "description": "Registered Training Organisation services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1094465614.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "registered-training-organisation-body",
        "component": "richText",
        "props": {
          "html": "<h4>Upgrade Your Skills with Industry-Recognised Training</h4>\n<p>We have seven Registered Training Organisations (RTO) that offer tailored, outcomes-based training across various industries and qualifications, which contribute to the growth and development of a skilled workforce. </p>\n<p>We provide accredited and non-accredited training to both individuals and businesses across Australia.</p>\n<p>Our training solutions include:</p>\n<ul>\n<li>Short courses (e.g. industry-specific training)</li>\n<li>Certificate courses</li>\n<li>Customised training packages for corporate customers</li>\n</ul>\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/NRT-Logo.png\" alt=\"\" /></p>\n<p><strong>Individuals</strong></p>\n<p>How we help you develop skills and enhance your employment opportunities:</p>\n<ul>\n<li>Flexible training options</li>\n<li>Qualification courses that align with industry requirements</li>\n<li>Expert trainers who support and mentor you throughout the training process</li>\n<li>Gain skills and knowledge to set you up for success</li>\n<li>Upgrade your industry certifications</li>\n<li>Subsidised training options are available. </li>\n</ul>\n\n<p><strong>Employers</strong></p>\n<p>How we help your business build a motivated and skilled workforce:</p>\n<ul>\n<li>Grow employee skills to meet current industry trends and standards</li>\n<li>Boost staff performance and confidence</li>\n<li>Improve productivity, time management, job satisfaction and morale</li>\n<li>Cost-effective and tailored training packages for businesses of all sizes.</li>\n</ul>\n\n<p><strong>For more information, contact:</strong></p>\n<p><a href=\"https://www.aga.com.au/training-courses/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">3829</span>) delivering flexible, tailored training for apprentices and trainees, schools and employers at our state-of-the-art facilities across Victoria.</p>\n<p><a href=\"https://www.itfe.edu.au/our-services/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_iTFE.png\" alt=\"\" /></a></p>\n<p>iTFE has been operating since 1998 and they’ve grown to become one of Australia’s leading private training organisations (RTO #6372). They deliver short courses, online courses and certificate and diploma-level qualifications to business customers and individuals nationally.</p>\n<p><a href=\"https://www.naratraining.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_Nara.png\" alt=\"\" /></a></p>\n<p>Nara Training &amp; Assessing is a Nationally Accredited Registered Training Organisation (RTO: 4518) specialising in high-risk training and workplace safety courses in Perth.</p>\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/ATTC_MRAEL_proudly_part_of_RGB_logolockup_HORIZONTAL_STANDARD-e1783044691404-300x53.png\" alt=\"\" /></p>\n<p>Australian Trade Training College is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">31399</span>) located in Queensland delivering tailored training services including traditional trades, soft skills, corporate short courses and comprehensive training programs.</p>\n<p><a href=\"https://skillhire.com.au/training/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire is a Nationally Accredited Registered Training Organisation (RTO 0361) located in Western Australia that delivers a range of courses across many industries.</p>\n<p><a href=\"https://www.workandtraining.com.au/job-seekers/training-courses/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png\" alt=\"\" /></a></p>\n<p>Work &amp; Training is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">1126</span>) and the largest private provider of training and assessment in Tasmania. They offer a range of short courses aimed at increasing the employability and/or productivity of the labour force.</p>"
        }
      },
      {
        "id": "registered-training-organisation-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "registered-training-organisation-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "registered-training-organisation-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "registered-training-organisation-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "registered-training-organisation-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "Collaborative pre-employment programs to address skills shortage in regional towns",
              "description": "Collaborative pre-employment programs to address skills shortage in regional towns A pre-employment program aimed at addressing the skills shortage in the aged care sector is proving to be a success in a regional South Australian town. Like most areas of Australia, Berri was suffering from a shortage of workers, and with a lack of local on the ground training courses available, the solution wasn’t clear. […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/collaborative-pre-employment-programs-to-address-skills-shortage-in-regional-towns/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/secondary-education",
    "categoryPath": "/whatwedo_cat/education-skills-and-training",
    "title": "Secondary Education",
    "menuLabel": "Secondary Education",
    "description": "Secondary Education services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/ATCNB_HomePage-e1714450661902.png",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "secondary-education-body",
        "component": "richText",
        "props": {
          "html": "<h4>Get trade-qualified while finishing high school</h4>\n\n<p>Australian Trade College North Brisbane, part of the IntoWork Group, is a senior school located on Brisbane’s northside.</p>\n<p>As a purpose-built, co-educational Year 11 and 12 independent trade training centre, the senior school takes pride in offering a structured and well-supported trade and business-focused curriculum.</p>\n<p>The goal is to empower students with the skills and knowledge they need to excel in their chosen trade and secure employment opportunities.</p>\n<p>Australian Trade College North Brisbane helps you improve you skills and career prospects with:</p>\n<ul>\n<li>A wide range of qualifications, including:\n<ul>\n<li>Certificate I and Certificate II pre-apprenticeship courses</li>\n<li>Seamless transition to Certificate III with school-based apprenticeship or traineeship</li>\n<li>Specialised Certificate III courses with options for Diploma extensions</li>\n</ul>\n</li>\n<li>Industry-relevant curriculum delivered by experts</li>\n<li>Dedicated staff and comprehensive programs to support your journey</li>\n</ul>\n<p>For more information, visit our College: <a href=\"https://tradecollege.com.au/\">https://tradecollege.com.au/</a></p>"
        }
      },
      {
        "id": "secondary-education-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "secondary-education-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "secondary-education-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "secondary-education-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "secondary-education-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "secondary-education-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "secondary-education-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "secondary-education-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "secondary-education-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "secondary-education-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "Importance of Respect and Integrity highlighted in school award",
              "description": "Importance of Respect and Integrity highlighted in school award Sydney Road Community School in Brunswick is one of more than 100 that has recognised students through the inaugural IntoWork “Vibrant Futures” awards program. IntoWork, a leading not-for-profit provider of employment, skills, education and support services, launched the award in 2023 to support schools to recognise Year 11 students who exemplify the values of Integrity […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/importance-of-respect-and-integrity-highlighted-in-school-award/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/vocational-education-and-training",
    "categoryPath": "/whatwedo_cat/education-skills-and-training",
    "title": "Vocational Education and Training",
    "menuLabel": "Vocational Education and Training",
    "description": "Vocational Education and Training services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-911026924-e1714450715716.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "vocational-education-and-training-body",
        "component": "richText",
        "props": {
          "html": "<p>The IntoWork Group has seven businesses that deliver Vocational Education and Training (VET) programs.</p>\n<p>VET focuses on providing people with practical skills and knowledge required for specific industries or occupations and helps them gain the necessary competencies to enter the workforce or enhance their existing skills in a particular field.</p>\n<p>Our VET programs offer a wide range of courses and qualifications that are directly aligned with industry needs.</p>\n<p>These programs, delivered by our Registered Training Organisations (RTO), can include:</p>\n<ul>\n<li>Apprenticeships and Traineeships</li>\n<li>Certificates</li>\n<li>Diplomas</li>\n<li>Advanced diplomas</li>\n</ul>\n<p><strong> <img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/NRT-Logo.png\" alt=\"\" /></strong></p>\n<p><strong>The benefits of VET:</strong></p>\n<ul>\n<li>Hands-on learning to develop practical skills and industry-relevant training.</li>\n<li>Courses are designed in collaboration with industry experts and employers to make sure that the skills and knowledge taught are up-to-date and aligned with industry requirements.</li>\n<li>Employers value VET qualifications as they demonstrate practical skills and readiness for the workplace.</li>\n<li>Experience on-the-job training with work placements that often result in direct employment opportunities.</li>\n<li>Flexible course options enable a balance of studies with other work commitments. This includes full-time, part-time, online or blended learning options.</li>\n</ul>\n\n<p><strong>VET delivered in Secondary Schools (VETiS/VDSS):</strong></p>\n<p>VETiS programs offered by our Registered Training Organisations (RTOs) allow students in Years 10, 11, or 12 to combine their education with industry-specific skill development, providing a pathway to apprenticeships. By earning a Nationally Recognised Certificate II qualification, students gain a competitive edge in seamlessly transitioning into apprenticeships after completing year 11 or 12.</p>\n<p>Vocational Education and Training plays a crucial role in preparing individuals for the workforce, providing them with practical skills, industry knowledge, and recognised qualifications that enhance their employability and career prospects.</p>\n\n<p><strong>To learn more, contact:</strong></p>\n<p><a href=\"https://www.aga.com.au/training-courses/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">3829</span>) delivering flexible, tailored training for apprentices and trainees, schools and employers at our state-of-the-art facilities across Victoria.</p>\n\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/ATTC_MRAEL_proudly_part_of_RGB_logolockup_HORIZONTAL_STANDARD-e1783044691404-300x53.png\" alt=\"\" /></p>\n<p>Australian Trade Training College, is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">31399</span>) located in Queensland delivering tailored training services including traditional trades, soft skills, corporate short courses and comprehensive training programs.</p>\n<p><a href=\"https://www.itfe.edu.au/our-services/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_iTFE.png\" alt=\"\" /></a></p>\n<p>iTFE has been operating since 1998 and they have grown to become one of Australia’s leading private training organisations (RTO #6372). They deliver short courses, online courses and certificate and diploma-level qualifications to business customers and individuals nationally.</p>\n<p><a href=\"https://www.naratraining.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_Nara.png\" alt=\"\" /></a></p>\n<p>Nara Training &amp; Assessing is a Nationally Accredited Registered Training Organisation (RTO: 4518) specialising in high-risk training and workplace safety courses in Perth.</p>\n<p><a href=\"https://skillhire.com.au/training/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire is a Nationally Accredited Registered Training Organisation (RTO 0361) located in Western Australia that delivers a range of courses across many industries.</p>\n<p><a href=\"https://www.workandtraining.com.au/job-seekers/training-courses/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_WorkTraining.png\" alt=\"\" /></a></p>\n<p>Work &amp; Training is a Nationally Accredited Registered Training Organisation (RTO <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">1126</span>) and the largest private provider of training and assessment in Tasmania. They offer a range of short courses aimed at increasing the employability and/or productivity of the labour force.</p>"
        }
      },
      {
        "id": "vocational-education-and-training-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "vocational-education-and-training-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1431104327.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "vocational-education-and-training-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-160519031.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "vocational-education-and-training-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1330966690.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "vocational-education-and-training-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1252338137.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "vocational-education-and-training-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "vocational-education-and-training-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "vocational-education-and-training-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "vocational-education-and-training-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "Importance of Respect and Integrity highlighted in school award",
              "description": "Importance of Respect and Integrity highlighted in school award Sydney Road Community School in Brunswick is one of more than 100 that has recognised students through the inaugural IntoWork “Vibrant Futures” awards program. IntoWork, a leading not-for-profit provider of employment, skills, education and support services, launched the award in 2023 to support schools to recognise Year 11 students who exemplify the values of Integrity […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/importance-of-respect-and-integrity-highlighted-in-school-award/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/disability-employment-services",
    "categoryPath": "/whatwedo_cat/employment-recruitment",
    "title": "Disability Employment Services",
    "menuLabel": "Inclusive Employment Australia",
    "description": "Disability Employment Services services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1323530651-e1714450792198.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "disability-employment-services-body",
        "component": "richText",
        "props": {
          "html": "<p>Interact Australia, part of the IntoWork Group, is an Inclusive Employment Australia provider and a registered service provider for the National Disability Insurance Scheme (NDIS).  Their purpose is to support job seekers living with disabilities, injuries or health conditions find fulfilling employment. With a range of services including goal-setting, skills identification, resume and cover letter advice, Interact Australia helps individuals develop skills, and build confidence in the workplace.</p>\n<p><strong>Job search support services:</strong></p>\n<ul>\n<li>Introductions to employers</li>\n<li>Work experience placements</li>\n<li>Connections to apprenticeships, labour hire companies and industry groups</li>\n</ul>\n<p><strong>In-work support services:</strong></p>\n<ul>\n<li>On-the-job training</li>\n<li>Workplace equipment organisation</li>\n<li>Advice on workplace issues</li>\n</ul>\n<p>If you’re a job seeker with a permanent disability, injury or health condition, Interact Australia can help you create the future you dream of, today. </p>\n\n<p><strong>To find out more, contact:</strong></p>\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/Asset-2-8-2-300x108.png\" alt=\"\" /></p>\n\n<p>Help, part of the IntoWork Group, is a Queensland-based social enterprise helping people with disability lead fulfilling and independent lives.</p>\n<p>Over the past 50+ years, Help have created an integrated network of services to provide people with disability the essentials, routine, and stretch they seek in life.</p>\n<p>Whether it’s employment, learning, living arrangements, community involvement, or anything else in between – Help works alongside people to help them achieve the things they set out to.</p>\n<p>Help achieves this with the help of social enterprise businesses, organisational partnerships, Inclusive Employment Australia and NDIS service streams.</p>\n<p><strong>To find out more, contact:</strong></p>\n<p><a href=\"https://www.help.org.au/\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/HELPIW_lockup_CMYK_NONSTANDARD-01-1-300x141.png\" alt=\"\" /></a></p>"
        }
      },
      {
        "id": "disability-employment-services-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "disability-employment-services-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/carlin-wyatt.jpeg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "disability-employment-services-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Igne-Amy-and-Jacqui-Interact.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "disability-employment-services-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Dylan-image.jpeg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "disability-employment-services-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/wyattgoodnews.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "disability-employment-services-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "disability-employment-services-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "disability-employment-services-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "disability-employment-services-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "disability-employment-services-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/permanent-recruitment-executive-search",
    "categoryPath": "/whatwedo_cat/employment-recruitment",
    "title": "Permanent Recruitment / Executive Search",
    "menuLabel": "Permanent Recruitment / Executive Search",
    "description": "Permanent Recruitment / Executive Search services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-609072850-e1714450831453.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "permanent-recruitment-executive-search-body",
        "component": "richText",
        "props": {
          "html": "<h4>Partnering with individuals and businesses in recruitment</h4>\n<p>We’re here to help your business find the right hiring solutions based on your staffing needs and business goals.<br />\nOur team of experienced specialists know the industry inside out and can assist your businesses grow through strategic short- and long-term talent sourcing or provide individuals access to recruitment opportunities.</p>\n<h4>What we offer</h4>\n<p><strong>Permanent recruitment</strong> services designed to assist you to find successful, long-term employees for your team.</p>\n<p><strong>Executive recruitment</strong> services focused on identifying, assessing, and securing top-tier candidates.</p>\n<p><strong>Retained recruitment</strong> provides an exclusive recruiter for a client, meaning the job will only be filled through one recruitment company.</p>\n<p><strong>Contract recruitment</strong> provides short-term temporary, or contract staff quickly and without the risk and responsibility of employing someone permanently.</p>\n<p><strong>Outplacement Support</strong> provides individuals who have been made redundant the tools and assistance they need to help them back into employment quickly and successfully.</p>\n\n<p>If you’re looking for a recruitment partner that understands your business, or your individual circumstances – contact one of expert recruitment businesses:</p>\n\n<p><a href=\"https://findstaff.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png\" alt=\"\" /></a></p>\n<p><span lang=\"en-AU\" data-olk-copy-source=\"MessageBody\">FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates. Above all, we are the leading agency for recruitment in the printing, manufacturing, transport and logistics, construction, engineering and government sectors.</span></p>\n<p><span lang=\"en-AU\">Our team of experienced specialists know the industry inside and out, and can assist your business to grow through strategic short and long-term talent sourcing. We have partnered with clients across multiple industries and continue to meet all the service deliverables including, but not limited to:</span></p>\n<ul type=\"disc\">\n<li><span lang=\"en-AU\">Servicing the needs of the client to place suitable candidates within a desired time frame.</span></li>\n<li><span lang=\"en-AU\">Continued support, communication and service to resolve any queries or concerns.</span></li>\n<li><span lang=\"en-AU\">Compliance and Governance relating to our internal documentation and processes.</span></li>\n<li><span lang=\"en-AU\">Connecting clients with the best emerging talent and seasoned leaders.</span></li>\n</ul>"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "permanent-recruitment-executive-search-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1410862386-OUT.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "permanent-recruitment-executive-search-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Hunter_WebsiteBanner_V8.png",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "permanent-recruitment-executive-search-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-631666636.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "permanent-recruitment-executive-search-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1465624080.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "permanent-recruitment-executive-search-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "permanent-recruitment-executive-search-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/short-term-placements-labour-hire",
    "categoryPath": "/whatwedo_cat/employment-recruitment",
    "title": "Short Term Placements / Labour Hire",
    "menuLabel": "Short Term Placements / Labour Hire",
    "description": "Short Term Placements / Labour Hire services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-890270826-e1714450963553.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "short-term-placements-labour-hire-body",
        "component": "richText",
        "props": {
          "html": "<h4>Supporting your business with the staff you need</h4>\n<p>We know every business has unique staffing requirements.</p>\n<p>That’s why we offer tailored and cost-effective solutions designed to meet your specific needs through labour hire. If you require short-term staffing support, experienced tradespeople or an apprentice in training — we’ve got you covered. With us, you can ask for staff for immediate hire or develop a plan to implement some extra hands in the future.</p>\n<p>If you want to keep your business flowing and guarantee its success — contact one of our recruitment specialists:</p>\n<p><a href=\"https://findstaff.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png\" alt=\"\" /></a></p>\n<p>With over 25 years of industry expertise, a strong nationwide network and highly passionate team members, FindStaff is the leading agency for recruitment in the printing, manufacturing, transport and logistics, Government, administration and civil sectors.</p>\n<p><a href=\"https://skillhire.com.au/recruitment-solutions/labour-hire/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire delivers flexible staffing solutions &amp; labour hire services to clients across a wide range of industries such as construction, mining, civil and logistics. Skill Hire services Western Australia and South Australia.</p>\n<p><a href=\"https://www.aga.com.au/request-labour-hire-staff/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA can take care of all the recruitment for your workplace. Placements can be as short as a few weeks or long-term. Their candidates range from experienced and qualified tradespeople to those who have just completed their qualifications and are looking to get a full-time position in the workforce. Whatever your business needs are, they can design a cost-effective, flexible solution to provide immediate access to skilled, enthusiastic trades people.  AGA services all of Victoria and South Australia.</p>"
        }
      },
      {
        "id": "short-term-placements-labour-hire-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "short-term-placements-labour-hire-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1386175831-OUT.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "short-term-placements-labour-hire-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1332558192.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "short-term-placements-labour-hire-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/MicrosoftTeams-image-54.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "short-term-placements-labour-hire-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/MicrosoftTeams-image-55.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "short-term-placements-labour-hire-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "short-term-placements-labour-hire-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/workforce-australia-programs",
    "categoryPath": "/whatwedo_cat/employment-recruitment",
    "title": "Workforce Australia Programs",
    "menuLabel": "Workforce Australia Programs",
    "description": "Workforce Australia Programs services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-693340304-e1714451020226.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "workforce-australia-programs-body",
        "component": "richText",
        "props": {
          "html": "<p><img fetchpriority=\"high\" class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/Employment-Services-LH-No-Crest-descriptor_Colour_RGB.jpg\" alt=\"\" /></p>\n\n<p>As a Workforce Australia Services provider, we’re funded by the Australian Government through the Department of Employment and Workplace Relations (DEWR) to equip job seekers with the knowledge and tools to gain meaningful work, learn new skills or access support. </p>\n<p>We also help businesses to find the right staff to meet their workforce needs.</p>\n<p>Our programs include: </p>\n<p><b>Workforce Australia Employment Services </b>offers tailored support to long-term unemployed individuals to help break down employment barriers and enter sustained, meaningful work.  </p>\n<p><b>Transition to Work (TtW) </b>helps young people aged 15-24 into work or education. The program includes pre-employment support to develop practical skills, find local job opportunities and connect with education, training and relevant community services.</p>\n<p><b>Career Transition Assistance (CTA) </b>is tailored towards individuals aged 45 and over looking to re-enter the workforce or transition careers. We focus on building participants’ skills and confidence to become more competitive in their local labour market. </p>\n<p><b>Self-Employment Assistance</b> supports current and aspiring business owners in creating a viable small business. The program offers a range of free, flexible services to suit participants’ individual needs, delivered by small business experts. To learn more about the many benefits of our Workforce Australia programs, contact us today.  </p>\n\n<p><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png\" alt=\"\" /></p>\n<p>IntoJobs delivers Workforce Australia Employment Services, Self-Employment Assistance and Career Transition Assistance programs in regions in NSW, South Australia, Victoria, Queensland, Northern Territory and Western Australia. The programs are provided locally by IntoJobs delivery partners, AGA, Mas, MRAEL and GTNT Group.</p>\n\n<p><a href=\"https://intojobs.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/IntoJobs_delivered_by_AGA_RGBColour_HORIZONTAL_STANDARD.png\" alt=\"\" /></a></p>\n<p>AGA delivers IntoJobs Workforce Australia Self-Employment Assistance in Gippsland,Victoria.</p>\n\n<p><a href=\"https://intojobs.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/IntoJobs_delivered_by_MAS_RGB_HORIZONTAL_STANDARD.png\" alt=\"\" /></a></p>\n<p>Mas National delivers IntoJobs Workforce Australia Employment Services, Career Transition Assistance, Self-Employment Assistance within, Victoria, South Australia, Western Australia and Queensland.</p>\n\n<p><a href=\"https://intojobs.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/IntoJobs_delivered_by_MRAEL_RGB_HORIZONTAL_STANDARD.png\" alt=\"\" /></a></p>\n<p>MRAEL delivers IntoJobs Workforce Australia Employment Services and Self-Employment Assistance within Queensland.</p>\n\n<p><a href=\"https://intojobs.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/IntoJobs_delivered_by_GTNT_RGB_HORIZONTAL.png\" alt=\"\" /></a></p>\n<p>Group Training Northern Territory (GTNT) delivers IntoJobs Workforce Australia Employment Services in the Northern Territory.</p>\n<p><a href=\"https://www.aga.com.au/transition-to-work/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png\" alt=\"\" /></a></p>\n<p>AGA delivers Workforce Australia’s Transition to Work program in North East Melbourne.</p>\n<p><a href=\"https://skillhire.com.au/workforce-development/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p>Skill Hire delivers Workforce Australia’s Transition to Work and Career Transition Assistance programs in regions in Western Australia.</p>"
        }
      },
      {
        "id": "workforce-australia-programs-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "workforce-australia-programs-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/IMG_0328.jpg",
                "alt": "Workforce Australi",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "workforce-australia-programs-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Mary_Cropped.jpg",
                "alt": "Self-Employment Assistance",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "workforce-australia-programs-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Wendy1_Downsized.jpg",
                "alt": "I got the job",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "workforce-australia-programs-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/Dylan-Updated-photo.jpg",
                "alt": "I got the job!",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "workforce-australia-programs-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "workforce-australia-programs-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "workforce-australia-programs-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "workforce-australia-programs-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "Collaborative pre-employment programs to address skills shortage in regional towns",
              "description": "Collaborative pre-employment programs to address skills shortage in regional towns A pre-employment program aimed at addressing the skills shortage in the aged care sector is proving to be a success in a regional South Australian town. Like most areas of Australia, Berri was suffering from a shortage of workers, and with a lack of local on the ground training courses available, the solution wasn’t clear. […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/collaborative-pre-employment-programs-to-address-skills-shortage-in-regional-towns/"
            },
            {
              "icon": "article",
              "title": "From long-term benefits to entrepreneurial success",
              "description": "From long-term benefits to entrepreneurial success After applying for 357 jobs in three months, and only getting four responses, Murray Bridge resident Josh Wicking Feast was almost at breaking point. That was until he decided to open up his own business. The 38-year-old had always done seasonal work and had been on and off social security benefits since he left school […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/from-long-term-benefits-to-entrepreneurial-success/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/career-advice",
    "categoryPath": "/whatwedo_cat/transition-career-advice",
    "title": "Career Advice",
    "menuLabel": "Career Advice",
    "description": "Career Advice services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/HERO-iStock-1189962383-edited.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "career-advice-body",
        "component": "richText",
        "props": {
          "html": "<p><span lang=\"en-AU\" data-olk-copy-source=\"MessageBody\"><a href=\"https://masnational.com.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/09/MasNational_CMYK-300x114.png\" alt=\"\" /></a></span></p>\n<p><span lang=\"en-AU\" data-olk-copy-source=\"MessageBody\">The Mas National Future Pathways Program helps students, teachers, and parents explore career and educational pathways through Australian Apprenticeships and further training.</span></p>\n<p><span lang=\"en-AU\">Delivered by qualified career, mentoring and apprenticeship specialists, the program includes tailored in-person presentations, interactive online forums, and valuable resources.</span></p>\n<p><span lang=\"en-AU\">Key benefits include a solid foundation for career decisions, practical tools, and insights from experts in areas like Women in Trade, Clean Energy, and First Nations Apprenticeships.</span></p>\n<p><span lang=\"en-AU\">To get involved, <a href=\"https://masnational.com.au/schools/\">contact the Mas National team</a> to schedule the program according to your school’s needs. All schools within the Apprenticeship Connect Provider School Engagement Plan are eligible. Join the program to support your students’ future success with confidence and clarity.</span></p>"
        }
      },
      {
        "id": "career-advice-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "career-advice-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "career-advice-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "career-advice-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "career-advice-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "career-advice-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "career-advice-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "career-advice-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "career-advice-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "career-advice-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  },
  {
    "path": "/whatwedo_intowork/mature-age-programs",
    "categoryPath": "/whatwedo_cat/transition-career-advice",
    "title": "Mature Age Programs",
    "menuLabel": "Mature Age Programs",
    "description": "Mature Age Programs services delivered across Australia by the IntoWork Group.",
    "heroBanner": {
      "imageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/Career-Transition-Assistance-Here-e1714451091442.jpg",
      "contentAlignment": "center",
      "description": ""
    },
    "blocks": [
      {
        "id": "mature-age-programs-body",
        "component": "richText",
        "props": {
          "html": "<h4>Building your confidence for the modern workplace</h4>\n<p>If you’re a job seeker over the age of 45, we can help you build your skills and confidence so you’re ready to re-enter the workforce with confidence.</p>\n<p>The Career Transition Assistance program is designed for mature-aged job seekers looking to update their skillset and become more competitive in the local labour market.</p>\n<p>Running over six to eight weeks, we tailor our services to you and your goals.</p>\n<p><strong>The benefits:</strong></p>\n<ul>\n<li>Support to develop a career pathway plan</li>\n<li>Assistance to set and achieve goals</li>\n<li>Learn about all things digital</li>\n<li>Access to jobs in local networks</li>\n<li>Connect with local employers</li>\n<li>Customised training suited to your goals</li>\n</ul>\n<p>Through a combination of small group sessions and one-on-one support, we’ll support you through 75 hours of face-to-face sessions.</p>\n<p><strong>Eligibility:</strong></p>\n<p>You’re eligible if you’re aged 45 or over and are participating in one of the following employment services:</p>\n<ul>\n<li>Workforce Australia services</li>\n<li>Workforce Australia services online, including:\n<ul>\n<li>Online Base Service participants</li>\n<li>Online Full-Service participants</li>\n</ul>\n</li>\n<li>Disability Employment Services</li>\n</ul>\n\n<p><a href=\"https://intojobs.com.au/career-transition-assistance/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png\" alt=\"\" /></a></p>\n<p><strong>IntoJobs delivers Career Transition Assistance</strong> in Western Australia in Fitzroy, Perth and South West WA regions.</p>\n<p><a href=\"https://skillhire.com.au/training/career-transition-assistance/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/IntoWork__WebLogo_SkillHire.png\" alt=\"\" /></a></p>\n<p><strong>Skill Hire delivers Career Transition Assistance</strong> in Western Australia in <span class=\"ui-provider a b c d e f g h i j k l m n o p q r s t u v w x y z ab ac ae af ag ah ai aj ak\" dir=\"ltr\">Great Southern Wheatbelt, Esperance, Kalgoorlie</span>.</p>"
        }
      },
      {
        "id": "mature-age-programs-gallery",
        "component": "grid",
        "props": {
          "gridRows": 1,
          "gridColumns": 4
        },
        "children": {
          "column-1": [
            {
              "id": "mature-age-programs-gallery-1",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1488289673.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-2": [
            {
              "id": "mature-age-programs-gallery-2",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-903210012.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-3": [
            {
              "id": "mature-age-programs-gallery-3",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1149278789.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ],
          "column-4": [
            {
              "id": "mature-age-programs-gallery-4",
              "component": "image",
              "props": {
                "url": "https://intowork.com.au/wp-content/uploads/2023/09/iStock-1443628815.jpg",
                "alt": "",
                "caption": ""
              }
            }
          ]
        }
      },
      {
        "id": "mature-age-programs-contact-heading",
        "component": "richText",
        "props": {
          "html": "<h2 class=\"iw-section-heading\">For more information, contact</h2>"
        }
      },
      {
        "id": "mature-age-programs-brand-atcnb-1",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade College North Brisbane",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATCNB_CMYK_Non-Standard.png",
          "description": "Australian Trade College North Brisbane (ATCNB) is an independent, co-educational senior school that was established to provide students with the opportunity to complete their senior phase of learning whilst pursuing hands-on training towards a trade career. Located at Scarborough on the Redcliffe Peninsula, ATCNB provides senior school students with a variety of trade study pathways, […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://tradecollege.com.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-__trashed-2",
        "component": "brandTile",
        "props": {
          "name": "ATT",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATT_CMYK_NonStandard-scaled.jpg",
          "description": "With more than 30 years’ experience employing over 1000 apprentices, ATT provides opportunities for New Zealanders to train and become successful tradespeople. ATT is an independent non-profit Trust giving young Kiwis a step up into a career with long-term prospects. They partner with trade businesses and also mentor apprentices, supporting and nurturing both sides of […]",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.att.org.nz/"
        }
      },
      {
        "id": "mature-age-programs-brand-aga-3",
        "component": "brandTile",
        "props": {
          "name": "AGA",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_AGA.png",
          "description": "AGA supports apprentices and trainees through their Apprentice and Employment Services (AES), specialist mentoring and support programs, and pre-apprenticeship skills courses.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.aga.com.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-att-4",
        "component": "brandTile",
        "props": {
          "name": "Australian Trade Training College",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2025/08/ATTC_CMYK_Non-Standard.png",
          "description": "MRAEL’s Registered Training Organisation (RTO), the Australian Trade Training College (ATTC) specialises in delivering accredited trade training to apprentices and trainees across a range of industries including Automotive, Business, Work Health and Safety (WHS), Cookery & Hospitality, Construction, Carpentry & Joinery, Electrotechnology, Engineering and Plumbing. ATTC partners with senior secondary schools to provide VETiS programs ...",
          "ctaLabel": "Learn more",
          "ctaHref": "https://attc.org.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-findstaff-5",
        "component": "brandTile",
        "props": {
          "name": "FindStaff",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_Findstaff.png",
          "description": "FindStaff provides employment, executive search and labour hire solutions to a wide range of industries across Australia, connecting businesses of all sizes and requirements to quality candidates.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://findstaff.com.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-help-enterprises-6",
        "component": "brandTile",
        "props": {
          "name": "Help",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/HELPIW_lockup_CMYK_NONSTANDARD-01-1.png",
          "description": "Help, a social enterprise, assists people with disabilities in leading fulfilling and independent lives.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.help.org.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-interact-australia-7",
        "component": "brandTile",
        "props": {
          "name": "Interact Australia",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Interact-RGB-NEW-Logo-Non-Standard-e1762989569695.png",
          "description": "Interact Australia is a values based not-for-profit organisation, inspiring action and change for people with disabilities in the community since 1991.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://www.interact.com.au/"
        }
      },
      {
        "id": "mature-age-programs-brand-intojobs-2-8",
        "component": "brandTile",
        "props": {
          "name": "IntoJobs",
          "logoUrl": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Website-Logos_intojobs.png",
          "description": "IntoJobs core belief is that there is ‘a job for everyone’. Leveraging the collective experience of the Intowork Group of Businesses, IntoJobs delivers employment and career transition services.",
          "ctaLabel": "Learn more",
          "ctaHref": "https://intojobs.com.au/"
        }
      },
      {
        "id": "mature-age-programs-media-hub",
        "component": "mediaTiles",
        "props": {
          "heading": "Media Hub",
          "items": [
            {
              "icon": "article",
              "title": "One step at a time: Angel sets her sights on the future",
              "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children aged two and three was daunting, particularly without an […]",
              "backgroundColor": "#fce7e9",
              "href": "https://intowork.com.au/mediareleaseslist/one-step-at-a-time-angel-sets-her-sights-on-the-future/"
            },
            {
              "icon": "article",
              "title": "High praise: Hard work pays off for Apprentice of the Year",
              "description": "High praise: Hard work pays off for Apprentice of the Year Harry Lodge wasn’t even aware that roofing was a trade before he started his apprenticeship at the age of 18. All he knew was that he enjoyed fixing, making and creating with his hands. So when the opportunity came up through a friend, he was all in. Now 23, Harry is a fully qualified roof […]",
              "backgroundColor": "#fee8da",
              "href": "https://intowork.com.au/mediareleaseslist/high-praise-hard-work-pays-off-for-apprentice-of-the-year/"
            },
            {
              "icon": "article",
              "title": "Four decades from apprentice to employer",
              "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing anything else. Michelle secured a hairdressing apprenticeship in 1987, when trade […]",
              "backgroundColor": "#fcf4dd",
              "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
            }
          ]
        }
      }
    ]
  }
];
