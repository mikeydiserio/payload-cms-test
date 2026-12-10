import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';
import { collectiveHeroBanner, collectivePage } from './collective-page';

export interface NavPage {
  path: string;
  title: string;
  description: string;
  heroBanner?: {
    imageUrl: string;
    contentAlignment: 'center';
    description: string;
  };
  blocks: LayoutBlockNode[];
}

function richText(id: string, html: string): LayoutBlockNode {
  return { id, component: 'richText', props: { html } };
}

export const mediaHubPages: NavPage[] = [
  {
    path: '/media-hub/media-releases',
    title: "Media Releases",
    description: 'Statements and stories from across the IntoWork Group.',
    heroBanner: {
      imageUrl: "https://intowork.com.au/wp-content/uploads/2023/10/HEROiStock-1160730381-edited-e1714451188862.jpg",
      contentAlignment: 'center',
      description: '',
    },
    blocks: [
  {
    "id": "media-releases-tiles",
    "component": "mediaTiles",
    "props": {
      "showSearchBar": true,
      "items": [
        {
          "icon": "article",
          "title": "One step at a time: Angel sets her sights on the future",
          "description": "One step at a time: Angel sets her sights on the future When Angel moved from Eungella to Mackay with her two young children, almost everything felt uncertain. The 25-year-old had left the small mountain community in search of better access to medical services and more employment opportunities. But adjusting to a new town while caring for children ...",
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
          "description": "Four decades from apprentice to employer As a young girl in Mackay, Michelle Bates loved walking past a hair salon. She remembers the smell, how polished the hairdressers looked and the buzz of conversation inside. Hairdressing brought together everything she loved about fashion, creativity and people. She couldn’t imagine doing ...",
          "backgroundColor": "#fcf4dd",
          "href": "https://intowork.com.au/mediareleaseslist/four-decades-from-apprentice-to-employer/"
        },
        {
          "icon": "article",
          "title": "Tasmania’s next generation of skilled workers celebrated at Work & Training awards",
          "description": "Tasmania’s next generation of skilled workers celebrated at Work & Training awards Tasmania’s emerging workforce was celebrated on Friday night, with 17 outstanding apprentices, trainees and vocational education students recognised at the 2026 Work & Training Graduation and Awards Ceremony. Held at Wrest Point Hotel in Hobart on Friday 20 November, the annual event ...",
          "backgroundColor": "#fce7e9",
          "href": "https://intowork.com.au/mediareleaseslist/tasmanias-next-generation-of-skilled-workers-celebrated-at-work-training-awards/"
        },
        {
          "icon": "article",
          "title": "Four awards in a night cap Suraiya’s school-based traineeship journey",
          "description": "Four awards in a night cap Suraiya’s school-based traineeship journey Suraiya Williams could be forgiven for needing a little time to take in everything she achieved on the night of her high school graduation. While celebrating the end of Year 12 and collecting two awards from her school, the Skill Hire school-based trainee discovered she had also won two major ...",
          "backgroundColor": "#fee8da",
          "href": "https://intowork.com.au/mediareleaseslist/four-awards-in-a-night-cap-suraiyas-school-based-traineeship-journey/"
        },
        {
          "icon": "article",
          "title": "Full circle: Tara gives students the support she once needed",
          "description": "Full circle: Tara gives students the support she once needed Diagnosed with autism and ADHD during primary school, Tara Borrello often found the classroom a difficult place to navigate. She changed schools several times as her family and teachers tried to figure out how she could get the most out of her education. Focusing in class was challenging, and ...",
          "backgroundColor": "#fcf4dd",
          "href": "https://intowork.com.au/mediareleaseslist/full-circle-tara-gives-students-the-support-she-once-needed/"
        }
      ]
    }
  }
],
  },
  {
    path: '/media-hub/in-the-news',
    title: "In the News",
    description: 'Coverage of the people, employers and training providers working across the IntoWork network.',
    heroBanner: {
      imageUrl: "https://intowork.com.au/wp-content/uploads/2023/10/HERO-iStock-1189780272-edited.jpg",
      contentAlignment: 'center',
      description: '',
    },
    blocks: [
  {
    "id": "in-the-news-cards",
    "component": "basicTiles",
    "props": {
      "items": [
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/11/weeklytimesnow.svg",
          "imageAlt": "Victorian student farmer Jorja Duffy wins top award while working across two farms",
          "heading": "Victorian student farmer Jorja Duffy wins top award while working across two farms",
          "description": "",
          "href": "https://intowork.com.au/2026/11/15/victorian-student-farmer-jorja-duffy-wins-top-award-while-working-across-two-farms/"
        },
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/11/seymour-telegraph.png",
          "imageAlt": "Young farmer Jorja Duffy wins top agriculture awards",
          "heading": "Young farmer Jorja Duffy wins top agriculture awards",
          "description": "",
          "href": "https://intowork.com.au/2026/11/15/young-farmer-jorja-duffy-wins-top-agriculture-awards/"
        },
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/10/Business-News-logo.jpg",
          "imageAlt": "Skill Hire opts for centralised Bunbury location",
          "heading": "Skill Hire opts for centralised Bunbury location",
          "description": "",
          "href": "https://intowork.com.au/2026/10/14/skill-hire-opts-for-centralised-bunbury-location/"
        },
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/09/ATTC-women-in-trades-banner.jpg",
          "imageAlt": "Queensland training provider recognised for helping more women build careers in the trades",
          "heading": "Queensland training provider recognised for helping more women build careers in the trades",
          "description": "",
          "href": "https://intowork.com.au/2026/09/28/queensland-training-provider-recognised-for-helping-more-women-build-careers-in-the-trades/"
        },
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/09/Sentinel-Times.svg",
          "imageAlt": "The life of Riley: Powered by positive thinking",
          "heading": "The life of Riley: Powered by positive thinking",
          "description": "",
          "href": "https://intowork.com.au/2026/09/22/3595/"
        },
        {
          "imageUrl": "https://intowork.com.au/wp-content/uploads/2026/08/7news-logo.webp",
          "imageAlt": "MRAEL receives funding boost as part of SQW investment in jobs",
          "heading": "MRAEL receives funding boost as part of SQW investment in jobs",
          "description": "",
          "href": "https://intowork.com.au/2026/08/24/mrael-receives-funding-boost-as-part-of-sqw-investment-in-jobs/"
        }
      ]
    }
  }
],
  },
  {
    path: '/media-hub/response-papers-submissions',
    title: "Response Papers & Submissions",
    description: 'Consultation responses on vocational education, procurement, employment services and workforce participation.',
    heroBanner: {
      imageUrl: "https://intowork.com.au/wp-content/uploads/2023/10/HERO-iStock-1051139774-edited.jpg",
      contentAlignment: 'center',
      description: '',
    },
    blocks: [
  {
    "id": "response-papers-tiles",
    "component": "mediaTiles",
    "props": {
      "items": [
        {
          "icon": "article",
          "title": "Supporting Women to achieve VET-based Careers",
          "description": "Supporting Women to achieve VET-based Careers IntoWork Australia is a leading national provider of employment, skills and support services that enable educational, economic and workforce participation. IntoWork has 40 years’ experience in the delivery of workforce participation solutions and community support programs. IntoWork delivers ...",
          "backgroundColor": "#fce7e9",
          "href": "https://intowork.com.au/wp-content/uploads/2024/02/Supporting-Women-to-achieve-VET.pdf"
        },
        {
          "icon": "article",
          "title": "Strengthening the Indigenous Procurement Policy",
          "description": "Strengthening the Indigenous Procurement Policy IntoWork Australia demonstrates a comprehensive commitment to fostering an equitable future for First Nations individuals and businesses. Leveraging the Supply Nation Portal through its dedicated procurement team ensures the sourcing of services and goods from First Nations businesses. The ...",
          "backgroundColor": "#fee8da",
          "href": "https://intowork.com.au/wp-content/uploads/2024/02/Strengthening-the-Indigenous-Procurement-Policy-IntoWork-Australia-Response-Feb2024.pdf"
        },
        {
          "icon": "article",
          "title": "The Disability Employment Centre of Excellence",
          "description": "The Disability Employment Centre of Excellence Interact Australia (Part of the IntoWork Group) supports the core need for the Centre in driving increased economic participation to individuals with a disability. Research shows economic participation drives further independence in individuals’ lives, promoting higher quality of life and ...",
          "backgroundColor": "#fcf4dd",
          "href": "https://intowork.com.au/wp-content/uploads/2023/12/Interact-Australia-Centre-of-Excellence-consultation-response-Nov-2023.pdf"
        },
        {
          "icon": "article",
          "title": "New Voluntary Service for Parents",
          "description": "New Voluntary Service for Parents Meeting Parent’s Needs: How can the new service ensure that caring for children remains a priority for parents? IntoWork Australia believes there are fundamental program elements required to ensure caring for children remains the priority for parents. Placing Parent and Child at the centre of ...",
          "backgroundColor": "#fce7e9",
          "href": "https://intowork.com.au/wp-content/uploads/2023/10/IntoWork-Australia-New-Voluntary-Services-for-Parents-Response-1.pdf"
        }
      ]
    }
  }
],
  },
];

export const initiativePages: NavPage[] = [
  {
    ...collectivePage,
    heroBanner: { ...collectiveHeroBanner },
  },
  {
    path: '/initiatives/inner-north-community-foundation',
    title: "Inner North Community Foundation",
    description: 'Local philanthropy supports community organisations across Melbourne’s inner north.',
    heroBanner: {
      imageUrl: "https://intowork.com.au/wp-content/uploads/2023/10/HERO-BenjaminThomson-school2-edi.jpg",
      contentAlignment: 'center',
      description: '',
    },
    blocks: [
  {
    "id": "inner-north-body",
    "component": "richText",
    "props": {
      "html": "<h4><a href=\"https://www.innernorthfoundation.org.au/\" target=\"_blank\" rel=\"noopener\"><img class=\"iw-inline-logo\" src=\"https://intowork.com.au/wp-content/uploads/2023/10/Inner-North-Community-Found-LOGO.png\" alt=\"\" /></a></h4>\n\n<h3>Supporting our local community</h3>\n<p>We established The Inner North Community Foundation (the Foundation) in 2007 with support from Darebin, Merri-bek and Yarra City Councils as a means of giving back to our local community in Melbourne.</p>\n<p>The Foundation’s mission is to boost economic participation, strengthen local networks and promote social inclusion through partnerships and philanthropy. The Foundation is committed to supporting the charities, service providers and community groups who enable and support a harmonious and prosperous Inner North.</p>\n<p>To achieve the Foundation’s vision, we:</p>\n<ul>\n<li>Invest in local not-for-profit organisations through grants and other support</li>\n<li>Connect donors to local community groups and manage a donor network where people can contribute small and large donations</li>\n<li>Build partnerships to expand community leadership across our region</li>\n</ul>\n\n<h3>Making a difference since 2007</h3>\n<p>Since its opening, the Foundation has distributed over $5.7 million to more than 250 community groups, and ultimately, supported thousands of individuals across Darebin, Merri-bek and Yarra City Councils.</p>\n<p>$12.8 million in donations have been received, with $10.2 million in funds under management.   </p>\n<p>IntoWork has funded the <a href=\"https://www.innernorthfoundation.org.au/grants/community-grants/pathways-to-employment/\">Pathways to Employment Fund</a> since 2007 – one of 36 independent funds held by the Foundation. In 2022, the Pathways to Employment grants directly supported over 825 people on their employment journeys through 10 projects with leading community organisations. </p>\n<p>In 2021, we reaffirmed our partnership with the Foundation by committing to a $200,000 annual contribution to this fund for the next 30 years. We contribute towards the core operating costs of the Foundation.  </p>\n\n<p><strong>To learn more or get involved, visit <a href=\"http://www.innernorthfoundation.org.au/\">Inner North Community Foundation</a> or call <a href=\"tel:0386891967\">03 8689 1967</a>.</strong></p>"
    }
  },
  {
    "id": "inner-north-form",
    "component": "form",
    "props": {
      "formSlug": "inner-north-enquiry",
      "heading": "Enquiry Form"
    }
  },
  {
    "id": "inner-north-gallery",
    "component": "grid",
    "props": {
      "gridRows": 1,
      "gridColumns": 4
    },
    "children": {
      "column-1": [
        {
          "id": "inner-north-gallery-1",
          "component": "image",
          "props": {
            "url": "https://intowork.com.au/wp-content/uploads/2023/10/Arts-Project-Australia-2.jpg",
            "alt": "Arts Project Australia",
            "caption": ""
          }
        }
      ],
      "column-2": [
        {
          "id": "inner-north-gallery-2",
          "component": "image",
          "props": {
            "url": "https://intowork.com.au/wp-content/uploads/2023/10/Free_to_Feed_PTE_F20.jpg",
            "alt": "Free to Feed",
            "caption": ""
          }
        }
      ],
      "column-3": [
        {
          "id": "inner-north-gallery-3",
          "component": "image",
          "props": {
            "url": "https://intowork.com.au/wp-content/uploads/2023/10/For-Change-Co.jpg",
            "alt": "For Change Co",
            "caption": ""
          }
        }
      ],
      "column-4": [
        {
          "id": "inner-north-gallery-4",
          "component": "image",
          "props": {
            "url": "https://intowork.com.au/wp-content/uploads/2023/10/Preston-Reservoir-Neighbourhood-House.jpg",
            "alt": "Preston Reservoir Neighbourhood House",
            "caption": ""
          }
        }
      ]
    }
  },
  {
    "id": "inner-north-media-hub",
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
],
  },
];

export const contactPage: NavPage = {
  path: '/contact-us',
  title: 'Contact Us',
  description: 'Speak to IntoWork about employment, training, apprenticeships or community support.',
  blocks: [
    richText('contact-details', '<h2>Call or write to IntoWork</h2><p>Call <a href="tel:1300999675">1300 99 WORK (9675)</a> for general enquiries.</p><address>192 High Street<br>Northcote VIC 3070<br>Australia</address>'),
    richText('find-a-provider', '<h2>Looking for a specific provider?</h2><p>Find training, recruitment and support providers on <a href="/about-the-intowork-group/">The IntoWork Group</a> page.</p>'),
    {
      id: 'contact-form',
      component: 'form',
      props: { formSlug: 'contact-us', heading: 'Send an enquiry' },
    },
  ],
};
