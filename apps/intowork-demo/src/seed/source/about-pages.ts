import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';
type ContentLayoutDocument = { placeholders: Record<string, LayoutBlockNode[]> };

type Block = ContentLayoutDocument['placeholders']['main'][number];

const uploads = 'https://intowork.com.au/wp-content/uploads/';

export const aboutPagesWithoutBreadcrumbs = new Set<string>([
  '/about/governance',
  '/about/corporate-publications',
]);

export const aboutHeroBanners: Record<string, { imageUrl: string; contentAlignment: 'center'; description: string }> = {
  '/about/about-us': {
    imageUrl: uploads + '2023/10/HERO-iStock-910010646-edited.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/our-shared-values': {
    imageUrl: uploads + '2023/10/iStock-1150482926.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/governance': {
    imageUrl: uploads + '2023/10/iStock-488090460-e1714451243590.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/certifications': {
    imageUrl: uploads + '2023/11/iStock-1282633951.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/corporate-publications': {
    imageUrl: uploads + '2023/10/iStock-1162154672-edited.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/join-the-intowork-team': {
    imageUrl: uploads + '2023/10/iStock-476975662.jpg',
    contentAlignment: 'center',
    description: '',
  },
  '/about/our-reconciliation-action-plan': {
    imageUrl: uploads + '2026/03/RAP-artwork.png',
    contentAlignment: 'center',
    description: '',
  },
};

export const aboutClosingBlocks: Block[] = [
  {
    id: 'real-stories',
    component: 'realStoriesSlider',
    props: {
      heading: 'Real Stories',
      stories: [
        {
          name: 'John',
          role: 'Australian Trade College North Brisbane Client',
          imageUrl: uploads + '2023/10/John-1.jpg',
          imageAlt: 'John',
          quote:
            'A great alternative to senior high school for students who want to sample and/or learn a trade.\n\nOne of my sons is now a successful apprentice plumber after attending the College, and another is now attending the cadet program where students sample the different trades before selecting the desired option.',
        },
        {
          name: 'Jake',
          role: 'Interact Australia Participant',
          imageUrl: uploads + '2023/10/Jake-1.jpg',
          imageAlt: 'Jake',
          quote:
            'For the first time ever, I’m somewhere where I get called upon to do something and its done wonders for my confidence',
        },
        {
          name: 'Leeann Rayner',
          role: 'Former AGA & Kestrel CEO',
          imageUrl: uploads + '2023/10/Leeann-1.jpg',
          imageAlt: 'Leeann Rayner',
          quote:
            'We recognise that our apprentices, trainees, and host employers require comprehensive support to achieve positive results. We know that the more we can do to provide day-to-day assistance for all parties, the greater the benefits are.',
        },
        {
          name: 'Georges Cini',
          role: 'AGA Electrical Apprentice',
          imageUrl: uploads + '2023/10/Cini-e1729205629266.jpg',
          imageAlt: 'Georges Cini',
          quote:
            'I highly recommend AGA! I successfully completed an electrical apprenticeship over 3 years ago and I couldn’t fault them for the support and mentoring they provided me.\n\nI am currently running a successful electrical small business in domestic and small commercial jobs all over Melbourne. I thank you AGA for my growth and continued success!',
        },
        {
          name: 'Peter',
          role: 'IntoJobs Career Transition Assistance Participant',
          imageUrl: uploads + '2023/10/Pete.png',
          imageAlt: 'Peter',
          quote:
            'I’ve been working in a professional field for 25-30 years and I wanted to transition into a different field of work… Career Transition Assistance was exactly what I needed.',
        },
      ],
    },
  },
  {
    id: 'contact-link',
    component: 'cta',
    props: {
      heading: 'Ready to get started?',
      description: 'Call us to learn more about how we can support you or your business to grow and prosper.',
      buttonLabel: 'Contact Us Now',
      buttonHref: '/contact-us/',
    },
  },
];

function picture(path: string, alt: string, className: string, width?: number, height?: number): string {
  const dims = `${width ? ` width="${width}"` : ''}${height ? ` height="${height}"` : ''}`;
  return `<img class="${className}" src="${uploads + path}" alt="${alt}"${dims} loading="lazy">`;
}

function externalLink(href: string, label: string): string {
  return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

export const aboutPageDetails: Record<string, Block[]> = {
  '/about/about-us': [
    {
      id: 'purpose',
      component: 'richText',
      props: {
        html: `
          <p>${picture('2024/10/IntoWork-Main-Logowith-3-dots-tight-1024x315.png', 'IntoWork', 'aligncenter', 502, 154)}</p>
          <p>Founded in 1983, IntoWork is a not-for-profit registered charity and leading provider of employment, skills, education and support services that enable educational, economic and social participation.</p>
          <p>IntoWork employs more than 2600 staff in more than 200 locations across Australia and New Zealand, delivering across five core services areas</p>
          <ul>
            <li>Apprenticeships and Traineeships</li>
            <li>Education and Training</li>
            <li>Employment and Recruitment</li>
            <li>Transition and Career Advice</li>
            <li>Community Support Programs</li>
          </ul>
          <p>With a strategic blend of services, a localised approach, national partnerships, a strong values base and decades of experience, the IntoWork Group stands as a unique and dynamic organisation.</p>
          <p>IntoWork collaborates with Commonwealth, State, and Local governments to deliver contracted services. We also provide other services directly to employers, industries and individuals on a fee-for-service basis.</p>
          <p>As a not-for-profit provider, our team and culture are keys to our success and are reinforced by <a href="/about/our-shared-values/"><strong>Our Shared Values</strong></a> of Collaboration, Courage, Innovation, Integrity and Respect.</p>
          <p>Everything we do is underpinned by <strong><a href="/about/corporate-publications/">our vision</a></strong> – ‘Vibrant Futures’ – for our staff, service users and business clients.</p>
        `,
      },
    },
  ],
  '/about/our-shared-values': [
    {
      id: 'values-content',
      component: 'richText',
      props: {
        html: `
          <p>${picture('2024/10/IntoWorkvalues_lockup_linear_lgeformat_v2-1536x342.png', 'IntoWork Shared Values', 'alignfull', 1119, 250)}</p>
          <h2>Collaboration</h2>
          <h4>We are working together to create solutions</h4>
          <p>What that means to us:</p>
          <p>Unlocking our potential lies with us uniting and working as one connected team to achieve our purpose. Connected by this shared purpose, each of us see where we fit in and understand how our businesses connect. We look out from our teams and share information to benefit others across businesses in doing their work. We inspire and are inspired by how the team works together to achieve our purpose by building and maintaining internal and external relationships. We work to put in place business-wide practices to co-ordinate our efforts to avoid unnecessary duplication and work to create alignment and shared understanding of how our work is connected. People’s ideas, opinions and experiences are all around us. Working as one connected team, we’re open to, and seek out the different views, approaches and expertise of others to deliver better outcomes and improve what we do. We identify when we need to collaborate within and across teams and seek input before acting. We put our customers’ “great experience” at the heart of everything we do and the interactions we have with each other.</p>
          <h2>Courage</h2>
          <h4>We are accountable, open and brave</h4>
          <p>What that means to us:</p>
          <p>Living by this value requires us to be accountable. We take responsibility for how we behave, what we do and don’t do, the decisions we make and the impact we have on others. We’re clear on what’s required in our roles, who we need to work with and what we need to deliver. To meet our commitments internally and externally, we actively seek to understand the expectations of ourselves, our colleagues and customers. We talk to each other about what we’re accountable for and are open to giving and receiving feedback. We’re transparent about our performance, when it’s on track and when it’s not, and we speak up early when we need help. When we make mistakes or don’t deliver, we acknowledge, accept accountability and learn from the experience. We’re empowered to challenge the status quo, speak honestly and freely and share our views. We embrace and accept change. We’re shaping a culture where we won’t shy away from what we’re responsible for delivering – “The standard you walk past is the standard you accept”. We take pride in being courageous and proactive and celebrate this in ourselves and others.</p>
          <h2>Innovation</h2>
          <h4>We are listeners, learners, and leaders</h4>
          <p>What this means to us:</p>
          <p>At the heart of this value is learning; learning from one another and learning from what’s happening externally. This value requires us to seek out and truly hear the voices of our colleagues and customers. We can’t become complacent; we must continue to actively listen to what our customers need, not what we think they need. Our focus is on providing customers with innovative products and solutions — being the provider and employer of choice in delivering integrated workforce solutions for employers that enable pathways into participation for individuals. We’re not about innovation for innovation’s sake. We’re looking to continually improve what we do to make it better, to add value, to increase efficiency, to enhance our reputation and improve our working environment. We have an eye on the future, leading the way in finding opportunities and delivering solutions. Innovation doesn’t mean we improve and innovate on our own, we bring others with us — leading and supporting them to embrace and navigate change. We have a growth mindset where we are agile, willing, and able to take on and invest in new ways of working.</p>
          <h2>Integrity</h2>
          <h4>We are our actions and our words</h4>
          <p>What this means to us:</p>
          <p>Living this value, requires us to act with honesty, loyalty, and transparency. We know that having the trust of our customers, stakeholders, communities, and each other is central to our success and is the foundation of a strong business, reputation and culture. How we interact with our customers, our communities and each other matters. We take care and pay attention to detail in all our actions. Before we act, we think about the potential consequences and the impact on others, always looking to make decisions and take actions that are ethically, morally, and legally right. Our customers, the community and our colleagues will judge us according to whether we’re delivering what we’ve promised. So being our authentic selves and striving to have everybody’s best interests supported, is critically important.</p>
          <h2>Respect</h2>
          <h4>We are diverse, inclusive, and empowering</h4>
          <p>What this means to us:</p>
          <p>Respect for each other, our business practices and our customers, is central to our success. We each play a role in creating an inclusive workplace that’s welcoming, safe, healthy, rewarding and motivating. We recognise, value and celebrate the diverse range of experiences, expertise and thinking our people bring. We encourage others to share their thoughts and ideas to learn from our colleagues for the uniqueness they bring. We care about each other by treating everyone equally by actively listening with kindness, empathy, curiosity and authenticity. Every day, our customers and our people have a choice on who they wish to work with and for. For us, the basis for building strong and authentic two-way relationships is based on mutual respect.</p>
        `,
      },
    },
  ],
  '/about/governance': [
    {
      id: 'board',
      component: 'profileGrid',
      props: {
        heading: 'IntoWork Board',
        showDivider: true,
        profiles: [
          {
            name: 'Elizabeth Board',
            role: 'Chair',
            imageUrl: uploads + '2023/11/0009_Elizabeth-Board-CHAIR.jpg',
            imageAlt: 'Elizabeth Board',
            biography:
              'Elizabeth Board holds a BA, an M.Ed and a Grad Dip in Business Admin, as well as teaching degrees, and has studied in the USA and UK. She has taught at the primary, secondary and tertiary level and maintains a keen interest in, and commitment to, education in all its forms.\n\nShe has extensive experience in the not-for-profit sector, including universities, aged care, regional hospitals, apprenticeships and training, and community groups, focussing on governance and strategy. She has owned and run two small businesses and is a member of the Australian Institute of Company Directors, the Institute of Community Directors Australia and a Fellow of Educate Plus.',
          },
          {
            name: 'Dale Archer',
            role: 'Deputy Chair',
            imageUrl: uploads + '2023/11/0010_Dale-Archer-DIRECTOR.jpg',
            imageAlt: 'Dale Archer',
            biography:
              'Dale Archer joined the IntoWork Board in 2022 as a Director before being appointed Deputy Chair in 2025.\n\nWith over 45 years of experience in Commercial Banking and Finance, Dale brings a wide range of business skills and invaluable knowledge of the business landscape to the Board.\n\nDale joined the Board of Work & Training in 2015 and served as Deputy Chair, concluding his tenure in 2024. During his time on the board, his experience and connections with the Tasmanian business community were crucial to the organisation’s capabilities and growth.\n\nDale is passionate about the positive social impact that IntoWork has on participants, their families, friends and the wider community. He is a great advocate for our apprentices and trainees and the mentors, trainers and support staff who guide them through the challenges on their pathway to meaningful employment.',
          },
          {
            name: 'Julie-Anne Busch',
            role: 'Director',
            imageUrl: uploads + '2023/11/0007_Julie-Anne-Busch-DIRECTOR.jpg',
            imageAlt: 'Julie-Anne Busch',
          },
          {
            name: 'Kevin Breen',
            role: 'Director',
            imageUrl: uploads + '2023/11/0006_Kevin-Breen-DIRECTOR.jpg',
            imageAlt: 'Kevin Breen',
            biography:
              'Kevin is a well-regarded company director with more than 25 years of board experience.\n\nHe has acted as a director on the IntoWork board since 2000 and chairs a major subsidiary within the IntoWork Group.\n\nIn his substantive career, Kevin was a senior executive in local government whose responsibilities encompassed corporate governance, corporate planning, regional economic development, community services, land use planning, major projects and intergovernmental relations.\n\nKevin also acted as a sessional panel member on Planning Panels Victoria, a State Government body providing independent advice on major local and State-wide land use planning matters.\n\nHe holds a Bachelor of Economics and is a graduate member of the Australian Institute of Company Directors.',
          },
          {
            name: 'Bridie Gildea',
            role: 'Director',
            imageUrl: uploads + '2024/11/Untitled-design-40.png',
            imageAlt: 'Bridie Gildea',
          },
          {
            name: 'Jamie Harris',
            role: 'Director',
            imageUrl: uploads + '2024/11/Untitled-design-38.png',
            imageAlt: 'Jamie Harris',
          },
        ],
      },
    },
    {
      id: 'patron',
      component: 'profileGrid',
      props: {
        heading: 'Patron of IntoWork',
        showDivider: true,
        profiles: [
          {
            name: 'Hon. Alan Brown AM',
            role: 'Patron of IntoWork',
            imageUrl: uploads + '2023/11/Hon-Alan-Brown-AM.jpg',
            imageAlt: 'Hon. Alan Brown AM',
            biography:
              'The Hon. Alan Brown AM was appointed inaugural Patron by the Board of IntoWork in July 2019. Alan has dedicated many years of committed service to the community, through his role as a State Government Minister, in the establishment of Community Foundations, and as Chair of the Board of IntoWork from 2001 until the end of 2018. Over his tenure, IntoWork grew from 21 staff, 391 apprentices and trainees, to 701 staff, 1,894 apprentices, trainees and labour hire.\n\nAlan has also actively participated on CTC, AGA, MAS National, and Work & Training Boards, assisting them all in their development. He was also central in the establishment of the Inner North Community Foundation in 2007.\n\nAs Patron, Alan is invited to attend our functions across the country, speaking at events and continuing to contribute to the development of the Group through his insights and wisdom.\n\n*Former Chair – IntoWork*\n\n*Former Deputy Chair – MAS National*\n\n*Former Chair – AGA*\n\n*Former Chair – Work & Training*\n\nHon. Alan Brown is a former Victorian Government Minister and experienced Director in the not-for-profit, public and private sectors. A member of the Victorian State Parliament from 1979 to 1995 and a former Transport Minister and State Opposition Leader, Alan later served as Agent General in London. Alan also has extensive experience in Local Government and has helped establish and support a number of local community foundations and small businesses.',
          },
        ],
      },
    },
    {
      id: 'leadership',
      component: 'profileGrid',
      props: {
        heading: 'Leadership',
        showDivider: false,
        profiles: [
          {
            name: 'Christine Zechowski',
            role: 'Group CEO',
            imageUrl: uploads + '2024/10/Christine-Z2.png',
            imageAlt: 'Christine Zechowski',
          },
          {
            name: 'Nicolas West',
            role: 'Group Chief Development Officer',
            imageUrl: uploads + '2023/10/Untitled-design-41.png',
            imageAlt: 'Nicolas West',
          },
          {
            name: 'Estelle Vorster',
            role: 'Group Chief Information and Technology Officer',
            imageUrl: uploads + '2025/02/EV_004.jpg',
            imageAlt: 'Estelle Vorster',
          },
          {
            name: 'Cameron Taylor',
            role: 'Group Chief Financial Officer',
            imageUrl: uploads + '2023/10/Untitled-design-44.png',
            imageAlt: 'Cameron Taylor',
          },
        ],
      },
    },
  ],
  '/about/certifications': [
    {
      id: 'certifications-content',
      component: 'richText',
      props: {
        html: `
          <p>${picture('2023/11/ISO_27001_Final-Logo.jpg', 'ISO 27001 certification', 'alignbadge', 119, 119)}</p>
          <h4>Information Security Management Systems</h4>
          <p>IntoWork is ISO 27001 certified. ISO 27001 is the world’s best-known standard for <strong>information security management systems (ISMS)</strong>. It provides guidance for establishing, implementing, maintaining and continually improving our information security management system. Conformity with ISO 27001 means that IntoWork has put in place a system to manage risks related to the security of data owned or handled by us, and that this system respects all the best practices and principles enshrined in this International Standard.</p>
          <h4>Quality Management</h4>
          <p>IntoWork is ISO 9001 certified. ISO 9001 is a globally recognised standard for <strong>quality management</strong>. It helps improve our performance, meet customer expectations and demonstrates our commitment to quality. Its requirements define how to establish, implement, maintain, and continually improve our quality management system (QMS). Implementing ISO 9001 means IntoWork has put in place effective processes and trained staff to deliver flawless products or services time after time.</p>
        `,
      },
    },
  ],
  '/about/corporate-publications': [
    {
      id: 'publications-layout',
      component: 'columns',
      props: { layout: 'two' },
      presentation: { paddingTop: 'lg', paddingBottom: 'lg' },
      children: {
        'column-1': [
          {
            id: 'publications-accordion',
            component: 'richText',
            props: {
              html: `
                <h2>Publications</h2>
                <details name="publications" open>
                  <summary>Strategic Plan</summary>
                  <ul>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2025/11/Strategic-Plan-2025-28.pdf', 'IntoWork Australia Strategic Plan 2025-2028')}</li>
                  </ul>
                </details>
                <details name="publications">
                  <summary>Policies</summary>
                  <ul>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/Modern-Slavery-Statement-2019-2020-24022021.pdf', 'Statement Opposing Modern Slavery')}</li>
                  </ul>
                </details>
                <details name="publications">
                  <summary>Annual Reports</summary>
                  <ul>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2026/07/Annual-Report-2025-INTOWORK.pdf', '2024-2025 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2026/07/Annual-Report-2024-INTOWORK-compressed.pdf', '2023-2024 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://issuu.com/intowork3070/docs/itw_ar_fy22-23_v22_hr_digital?fr=sYzU2OTY3NTQwMDA', '2022-2023 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/Annual-Report-FY21-22-webversion.pdf', '2021-2022 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2024/01/IntoWork_Annual_Report_2020-2021.pdf', '2020-2021 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/IntoWork_Annual_Report_2019-2020.pdf', '2019-2020 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/11/IntoWork_Annual_Report-2018-19.pdf', '2018-2019 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/11/Annual-Report-2017-18-web-11012019.pdf', '2017-2018 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/11/IntoWork_Annual_Report_16_17-20180618-WEB.pdf', '2016-2017 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/Annual_Report_2015-2106_20170620_web.pdf', '2015-2016 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/IntoWork_Australia_Annual_Report_2015.pdf', '2014-2015 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/IntoWork-Annual-Report_2013_2014_Low_Res.pdf', '2013-2014 IntoWork Australia Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/INGT-Annual-Rpt-FINAL_WEB-280214.pdf', '2012-2013 IntoWork Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/ingt-2011-12-annual-report.pdf', '2011-2012 IntoWork Annual Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/ingt-2010-11-annual-report-to-the-3-member-councils.pdf', '2010-2011 IntoWork Annual Report to the 3 Member Councils')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/INGT-2009-10-Annual-Report-to-Member-Councils-Final-Draft.pdf', '2009-2010 IntoWork Annual Report to the 3 Member Councils')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/2010-2011-ingt-ltd-annual-report-.pdf', '2010-2011 IntoWork Chairman’s Report')}</li>
                    <li>${externalLink('https://intowork.com.au/wp-content/uploads/2023/09/INGT-Ltd-2009-10-Annual-Report.pdf', '2009-2010 IntoWork Chairman’s Report')}</li>
                  </ul>
                </details>
                <details name="publications">
                  <summary>40 years of IntoWork</summary>
                  <ul>
                    <li>${externalLink('https://issuu.com/intowork3070/docs/coffee_book_layouts_landscape_single_spread_digita?utm_medium=referral&utm_source=intowork.com.au', '40 years of IntoWork')}</li>
                  </ul>
                </details>
              `,
            },
          },
        ],
        'column-2': [
          {
            id: 'publications-image',
            component: 'image',
            props: {
              url: uploads + '2023/10/iStock-950592934.jpg',
              alt: 'Corporate Publications',
              caption: '',
            },
          },
        ],
      },
    },
  ],
  '/about/join-the-intowork-team': [
    {
      id: 'join-team-content',
      component: 'richText',
      props: {
        html: `
          <h4>Join IntoWork and make a meaningful impact in people’s lives.</h4>
          <p>With over 40 years of experience, we are the leading Australian provider of employment, skills &amp; education, and support services. At IntoWork, we prioritise the growth and development of our employees, fostering a collaborative and rewarding work culture.</p>
          <p>Our central corporate services play a vital role in the operations of our Group of Businesses. We fully immerse our teams in the businesses they support, equipping them with the necessary tools, insights, capabilities, and advice to thrive.</p>
          <p>We offer a wide range of opportunities within our corporate services, covering various specialties such as Information Technology, Accounting, Marketing, People and Culture, Workforce Development, and other specialised roles.</p>
          <h4>Interested in joining our team?</h4>
          <p>Create a profile in our Talent Community that can be updated anytime to build towards your career goals. You’ll also:</p>
          <ul>
            <li>Receive personalised career advice from our expert team, even if you’re not ready to apply.</li>
            <li>Get connected to suitable job opportunities within our Group and through our network of hiring managers.</li>
            <li>Be the first to know about new job opportunities by registering.</li>
            <li>Access services that can help you grow professionally.</li>
          </ul>
          <p>Don’t miss out, ${externalLink('https://www.livehire.com/talent/community/intowork/careers/contact', 'register today!')}</p>
        `,
      },
    },
    {
      id: 'job-listings-link',
      component: 'cta',
      props: {
        heading: '',
        description: '',
        buttonLabel: 'View Current Job Listings',
        buttonHref: 'https://www.livehire.com/widgets/job-listings/intowork?multiSegment=True',
      },
    },
  ],
  '/about/our-reconciliation-action-plan': [
    {
      id: 'rap-content',
      component: 'richText',
      props: {
        html: `
          <h2>Our Reconciliation Action Plan</h2>
          <p>The IntoWork vision for reconciliation is consistent with our organisational vision which is to create “Vibrant Futures”. We recognise that reconciliation is embedded in shared experience and mutual respect and we are committed to working towards this vision with Aboriginal and Torres Strait Islander people and their communities through collaboration, opportunities and choice. IntoWork is committed to the development of a Reflect RAP as a genuine commitment to build on and strengthen our existing relationships with Aboriginal and Torres Strait Islander people, organisations and communities. It will provide the foundation for how we enhance our processes, and identify and structure initiatives to support reconciliation. As a provider of Employment Services and Corporate Shared Services across the IntoWork Group this RAP will focus both on reconciliation activities we can undertake within IntoWork Australia, and those which we can support through our delivery of services to all Businesses within the Group.</p>
          <p><strong>To support this commitment, our approach is underpinned by the following guiding principles relating to Aboriginal and Torres Strait Islander peoples:</strong></p>
          <ul>
            <li>Empowering economic and social development</li>
            <li>Recognising and promoting the rights of Aboriginal and Torres Strait Islander Australians</li>
            <li>Inspiring leadership for reconciliation</li>
            <li>Increase awareness and education around culture and removing misconceptions</li>
            <li>Celebrating cultures and embracing history</li>
            <li>Promoting diversity and inclusion</li>
            <li>Support interaction and engagement of Aboriginal and Torres Strait Islander peoples with our workforce</li>
            <li>Acknowledge the Traditional Custodians of Country</li>
            <li>Attend local community activities</li>
            <li>Promote national activities and days of recognition</li>
            <li>Engage guest speakers to provide cultural understanding</li>
            <li>Provide cultural awareness training to staff</li>
            <li>Identify and/or create Aboriginal and Torres Strait Islander identified positions to enhance our ability to attract candidates to IntoWork roles</li>
            <li>Promote our employment opportunities to local First Nation’s community services and groups</li>
          </ul>
          <p><strong>RAP Working Group members include the below:</strong></p>
          <ul>
            <li>RAP Champion / Group CEO Group CFO</li>
            <li>Business Leader representatives from the IntoWork Group</li>
            <li>National Marketing and Communications Manager</li>
            <li>First Nations Engagement Advisor</li>
            <li>Diversity and Inclusion Advisor</li>
            <li>National People &amp; Performance Manager</li>
          </ul>
        `,
      },
    },
    {
      id: 'read-rap',
      component: 'cta',
      props: {
        heading: '',
        description: '',
        buttonLabel: 'Read our full Reconciliation Action Plan',
        buttonHref: 'https://intowork.com.au/wp-content/uploads/2026/03/IntoWork-RAP-Document.pdf',
      },
    },
  ],
};
