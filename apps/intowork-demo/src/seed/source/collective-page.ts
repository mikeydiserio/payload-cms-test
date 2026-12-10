import type { LayoutBlockNode } from '@payload-cms/shared/seed/types';

const uploads = 'https://intowork.com.au/wp-content/uploads/';
const themeImages = 'https://intowork.com.au/wp-content/themes/intowork/assets/images/demo/digital-hub/';

export const collectiveHeroBanner = {
  imageUrl: uploads + '2024/08/DSC8839_EDITED_high-res-scaled-1.jpg',
  contentAlignment: 'center',
  description: '',
} as const;

const collectiveEvents = [
  {
    "title": "Parramatta Event",
    "date": "July 31, 2024",
    "category": "Parramatta",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/08/061567dc-7823-4e9e-bfbc-41d382f13ea3-scaled.jpg",
    "coverImageAlt": "Parramatta Event (July 31, 2024)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/08/061567dc-7823-4e9e-bfbc-41d382f13ea3-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/98178467-d34e-43b4-8bc6-0b8a95456ab2-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/dfce91ab-3aa3-4403-a200-55b606b63ba0-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/4454d905-0f4c-43e3-9dcd-d0481d5e5202-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/8d0afa3f-da2d-42e2-9e82-4006aced67cc.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/c6445560-71d0-4bb7-80fb-07a66018d011-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/be0d6107-5193-4008-b753-97f00e5fc5ed-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/a2c15e82-a3c4-4f3c-abab-71510bed8855-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/536b753b-e1d0-4376-bac3-07bb4f11ee00.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "July 17, 2024",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1538.jpg",
    "coverImageAlt": "Adelaide Event (July 17, 2024)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1538.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1407.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1432.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1415.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1440.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1453.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1504.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1524.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/08/IMG_1403.jpg"
    ]
  },
  {
    "title": "Launceston Event",
    "date": "June 6, 2024",
    "category": "Launceston",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/06/20240606_035151077_iOS-scaled-1.jpg",
    "coverImageAlt": "Launceston Event (June 6, 2024)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/06/20240606_035151077_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/06/20240606_021822997_iOS_1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/06/20240606_034542985_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/06/20240606_021653290_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/06/20240606_020659126_iOS-scaled-1.jpg"
    ]
  },
  {
    "title": "Melbourne Event",
    "date": "May 23, 2024",
    "category": "Melbourne",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4095-scaled-1.jpg",
    "coverImageAlt": "Melbourne Event (May 23, 2024)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4095-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4117-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4154-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4136-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/05/IMG_4087-scaled-1.jpg"
    ]
  },
  {
    "title": "Mackay Event",
    "date": "March 12, 2024",
    "category": "Mackay",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/03/20240606_021653290_iOS-scaled-1.jpg",
    "coverImageAlt": "Mackay Event (March 12, 2024)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/03/20240606_021653290_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/03/434191253_722422030061376_5262114748366854356_n.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/03/432763405_722422260061353_6767776228019831450_n.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/03/Mackay.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "October 19, 2023",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-72-scaled-1.jpg",
    "coverImageAlt": "Adelaide Event (October 19, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-72-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-68-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-74-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-40-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-9-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-48-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/Collective1910-HR-3-scaled-1.jpg"
    ]
  },
  {
    "title": "Brisbane Event",
    "date": "October 12, 2023",
    "category": "Brisbane",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/10/DSC8839_EDITED_high-res-scaled-1.jpg",
    "coverImageAlt": "Brisbane Event (October 12, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8839_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8834_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8887_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8609_EDITED_high-res-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8712_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8720_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/10/DSC8623_EDITED_high-res-scaled-1.jpg"
    ]
  },
  {
    "title": "Melbourne Event",
    "date": "September 20, 2023",
    "category": "Melbourne",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/09/DSC7858_EDITED_high-res-scaled-1.jpg",
    "coverImageAlt": "Melbourne Event (September 20, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7858_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7787_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7788_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7780_EDITED_high-res-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7963_EDITED_high-res-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/09/DSC7901_EDITED_high-res-scaled-1.jpg"
    ]
  },
  {
    "title": "Canberra Collective",
    "date": "August 22, 2023",
    "category": "Canberra",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-47-scaled-1.jpg",
    "coverImageAlt": "Canberra Collective (August 22, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-47-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-11-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-38-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-70-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-16-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-28-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-31-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-27-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/08/CANBERRA-HR-60-scaled-1.jpg"
    ]
  },
  {
    "title": "Hobart Collective",
    "date": "July 31, 2023",
    "category": "Hobart",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-13-scaled-1.jpg",
    "coverImageAlt": "Hobart Collective (July 31, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-13-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-25-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-31-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-2-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/SPEAKER-HR-4-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/GROUP-HR-22-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/GROUP-HR-8-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/MINGLE-HR-28-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/07/MINGLE-HR-35-scaled-1.jpg"
    ]
  },
  {
    "title": "Sydney Event",
    "date": "June 22, 2023",
    "category": "Sydney",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/06/20230622_012923763_iOS-scaled-1.jpg",
    "coverImageAlt": "Sydney Event (June 22, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/06/20230622_012923763_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/06/20230622_012845507_iOS_1-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/06/20230622_033017817_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/06/20230622_031919299_iOS-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/06/20230622_012948854_iOS_1-scaled-1.jpg"
    ]
  },
  {
    "title": "Brisbane Collective",
    "date": "May 23, 2023",
    "category": "Brisbane",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6742-scaled-1.jpg",
    "coverImageAlt": "Brisbane Collective (May 23, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6742-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-SPEAKER-HR-6154-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-SPEAKER-HR-6134-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6633-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6609-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6691-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6689-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-MEDIA-WALL-HR-6735-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/05/2023-05-23-BRISBANE-SPEAKER-HR-6203-scaled-1.jpg"
    ]
  },
  {
    "title": "Perth Collective",
    "date": "March 21, 2023",
    "category": "Perth",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2023/03/DSC0217-1-scaled-1.jpg",
    "coverImageAlt": "Perth Collective (March 21, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0217-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0469-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0278-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/337303475_784904200018867_2369363854083810185_n.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0076-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0445-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0451-1-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0274-scaled-1.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC0247-scaled-1.jpg"
    ]
  },
  {
    "title": "Melbourne Event",
    "date": "March 16, 2023",
    "category": "Melbourne",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/DSC9053-1-scaled.jpg",
    "coverImageAlt": "Melbourne Event (March 16, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC9053-1-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC9292-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8960-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8925-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC9145-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC9131-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC9193-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC9277-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2023/03/DSC8959-scaled.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "February 28, 2023",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/32.jpg",
    "coverImageAlt": "Adelaide Event (February 28, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/32.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/35.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/34.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/27.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/29-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/26-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/19.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/14.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/01.jpg"
    ]
  },
  {
    "title": "Launceston Event",
    "date": "February 16, 2023",
    "category": "Launceston",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9712_EDITED-Low-res-scaled.jpg",
    "coverImageAlt": "Launceston Event (February 16, 2023)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9712_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9752_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9535_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9605_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9618_EDITED-Low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9573_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9612_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9634_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9700_EDITED-Low-res-scaled.jpg"
    ]
  },
  {
    "title": "Sydney Event",
    "date": "November 22, 2022",
    "category": "Sydney",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9120_EDITED-Low-res-scaled.jpg",
    "coverImageAlt": "Sydney Event (November 22, 2022)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9120_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9097_EDITED-Low-res-1-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9981_EDITED-Low-res-1-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9065_EDITED-Low-res-1-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9077_EDITED-Low-res-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9123_EDITED-Low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9130_EDITED-Low-res-2-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A9083_EDITED-Low-res-1-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/0X0A9975_EDITED-Low-res-1-scaled.jpg"
    ]
  },
  {
    "title": "Hobart Event",
    "date": "October 19, 2022",
    "category": "Hobart",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8785-scaled.jpg",
    "coverImageAlt": "Hobart Event (October 19, 2022)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8785-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8757-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8743-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8849-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8870-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8845-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8830-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8777-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8771-scaled.jpg"
    ]
  },
  {
    "title": "Brisbane Event",
    "date": "October 12, 2022",
    "category": "Brisbane",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8129-scaled.jpg",
    "coverImageAlt": "Brisbane Event (October 12, 2022)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8129-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9292-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8158-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9269-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/KG8A8179-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9214-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9252-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9217-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/PMAR9230-scaled.jpg"
    ]
  },
  {
    "title": "Melbourne Event",
    "date": "August 24, 2022",
    "category": "Melbourne",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/DSC8703.jpg",
    "coverImageAlt": "Melbourne Event (August 24, 2022)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8703.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8672.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8533.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8633.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8473.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8698.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8466.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC8802.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/abcd0235-b5b7-49b8-87b2-ddab712eb7bd.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "July 26, 2022",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/DSC4917_EDITED_low-res.jpg",
    "coverImageAlt": "Adelaide Event (July 26, 2022)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4917_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4904_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4968_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4636_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4452_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4536_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4667_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4913_EDITED_low-res.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/DSC4745_EDITED_low-res.jpg"
    ]
  },
  {
    "title": "Brisbane Event",
    "date": "October 19, 2021",
    "category": "Brisbane",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9784.jpg",
    "coverImageAlt": "Brisbane Event (October 19, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9784.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9848.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9538.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9617.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/IMG_3875.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9614.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9381.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9459.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A9495.jpg"
    ]
  },
  {
    "title": "Launceston Event",
    "date": "September 24, 2021",
    "category": "Launceston",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/Collective-62_websize.jpg",
    "coverImageAlt": "Launceston Event (September 24, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-62_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-91_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-67_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-52_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-25_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-37_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-78_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-59_websize.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-5_websize.jpg"
    ]
  },
  {
    "title": "Brisbane Event",
    "date": "May 11, 2021",
    "category": "Brisbane",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/IMG_2602.jpg",
    "coverImageAlt": "Brisbane Event (May 11, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/IMG_2602.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A6249.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A6032.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/IMG_2721.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1620697494652.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/IMG_2568.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/IMG_2712.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1R2A6331.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/1620705441750.jpg"
    ]
  },
  {
    "title": "Hobart Event",
    "date": "May 6, 2021",
    "category": "Hobart",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/Collective-103.jpg",
    "coverImageAlt": "Hobart Event (May 6, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-103.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-87.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-56.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-60-e1727240170379.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-29.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-74.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-26.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-109.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Collective-27.jpg"
    ]
  },
  {
    "title": "Melbourne Event",
    "date": "April 22, 2021",
    "category": "Melbourne",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/collective-138.jpg",
    "coverImageAlt": "Melbourne Event (April 22, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-138.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-112.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-111.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-072.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-199.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-189.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-082.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-175.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/collective-075.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "March 25, 2021",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/STM_0179.jpg",
    "coverImageAlt": "Adelaide Event (March 25, 2021)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0179.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0230.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0362.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0272.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0267.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM2319.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0247.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0395-Edit.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_0430.jpg"
    ]
  },
  {
    "title": "Adelaide Event",
    "date": "November 20, 2019",
    "category": "Adelaide",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/STM_8859.jpg",
    "coverImageAlt": "Adelaide Event (November 20, 2019)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8859.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8900.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8878.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8860.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8823.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8779.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8696-Edit.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM_8733.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/STM7100.jpg"
    ]
  },
  {
    "title": "Launceston Event",
    "date": "October 30, 2019",
    "category": "Launceston",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/MMP_9125-12-scaled.jpg",
    "coverImageAlt": "Launceston Event (October 30, 2019)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_9125-12-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_9062-118-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_9092-18-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8306-208-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8231-192-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8124-186-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8127-151-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8247-240-scaled.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/MMP_8094-15-scaled.jpg"
    ]
  },
  {
    "title": "Hobart Event",
    "date": "October 16, 2019",
    "category": "Hobart",
    "coverImageUrl": "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-59.jpg",
    "coverImageAlt": "Hobart Event (October 16, 2019)",
    "photos": [
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-59.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-154.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-65.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-3.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-15.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-11.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-106.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-99.jpg",
      "https://intowork.com.au/wp-content/uploads/2024/09/Womens_Collective-81.jpg"
    ]
  }
];

export const collectivePage = {
  path: '/initiatives/collective',
  title: 'Collective',
  description: 'Collective, powered by IntoWork, is an inclusive group for women in business running face-to-face events across Australia.',
  blocks: [
    {
      id: 'collective-intro',
      component: 'brandStatement',
      props: {
        logoUrl: uploads + '2023/10/Collective-Logo-Eventbrite.jpg',
        logoAlt: 'Collective — Inspiring Women in Business',
        statement:
          'Collective, powered by IntoWork, is an inclusive group for women in business and runs face-to-face events in all states and territories. Collective teaches us that individually, we’re powerful — but together we’re unstoppable. We partner with local not-for-profit organisations raising $82,000 to date.',
        italic: true,
        showAccentGraphic: true,
      },
    },
    {
      id: 'collective-impact',
      component: 'impactBanner',
      props: {
        heading: 'Making A\nPositive Impact',
        description:
          'Each Collective event supports the wider community by partnering with local not-for-profit organisations who work directly with women and children in need.',
        backgroundImageUrl: themeImages + 'img-collective-2.jpg',
        overlayColor: 'rgba(0, 5, 52, 0.72)',
        slides: [
          {
            imageUrl: themeImages + 'img-collective-brands-2.png',
            imageAlt: 'Local not-for-profit charity partners supported by Collective events',
          },
          {
            imageUrl: themeImages + 'img-collective-brands-3.png',
            imageAlt: 'Additional regional charity partners supported by Collective events',
          },
        ],
      },
    },
    {
      id: 'collective-gallery',
      component: 'eventGallery',
      props: {
        heading: 'Event Gallery',
        initialVisibleCount: 9,
        loadMoreLabel: 'Load more',
        events: collectiveEvents,
      },
    },
    {
      id: 'collective-media-hub',
      component: 'mediaTiles',
      props: {
        heading: 'Media Hub',
        items: [
          {
            icon: 'article',
            title: 'Chamber of Commerce CEO to inspire Launceston women',
            description:
              'One of Tasmania’s most prominent business leaders, Alina Bain, will share insights into how the influential women in her life have shaped her journey to success at Collective’s Inspiring Women in Business Launceston event this month.',
            backgroundColor: '#fce7e9',
            href: 'https://intowork.com.au/mediareleaseslist/chamber-of-commerce-ceo-to-inspire-launceston-women/',
          },
          {
            icon: 'article',
            title: 'Collective to support domestic violence charity',
            description:
              'Women’s networking and mentoring initiative Collective will use its Melbourne event to raise funds for domestic and family violence charity Banksia Academy.',
            backgroundColor: '#fee8da',
            href: 'https://intowork.com.au/mediareleaseslist/collective-to-support-domestic-violence-charity/',
          },
          {
            icon: 'article',
            title: 'Renowned leadership coach to speak at Collective Perth event',
            description:
              'Liz Del Borrello, a certified business and personal coach specialising in leadership, will take the stage at Collective’s Inspiring Women in Business Perth event this month.',
            backgroundColor: '#fcf4dd',
            href: 'https://intowork.com.au/mediareleaseslist/renowned-leadership-coach-to-speak-collective-perth-event/',
          },
        ],
      },
    },
  ] satisfies LayoutBlockNode[],
};
