import type { PrivacyCopy } from '../types';

export default {
  meta: { title: 'Privacy notice', description: 'How FloreSer GDL handles your personal data.' },
  linkLabel: 'Privacy notice',
  updatedLabel: 'Last updated',
  back: 'Back to home',
  sections: [
    {
      heading: 'Who is responsible',
      paragraphs: [
        'FloreSer GDL, located in {place}, is responsible for your personal data. Contact: WhatsApp {phone}.',
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'This site has no forms, accounts or cookies, and does not collect personal data by itself.',
        'If you message us on WhatsApp, Instagram or Facebook, we may receive your name, phone number, delivery address and order details, only because you share them with us.',
      ],
    },
    {
      heading: 'How we use it',
      paragraphs: [
        'We use that data only to reply to you, prepare and deliver your order, and follow up on it. We do not sell it or use it for third-party advertising.',
      ],
    },
    {
      heading: 'Third parties',
      paragraphs: [
        'WhatsApp, Instagram and Facebook are Meta services and handle your data under their own privacy policies.',
        'The site is hosted on Cloudflare, which processes technical data such as your IP address to serve the pages and protect the site from abuse.',
      ],
    },
    {
      heading: 'Visit statistics',
      paragraphs: [
        'We count visits anonymously with Cloudflare Web Analytics, without cookies and without identifying you.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'You can ask to access, correct or delete your data, or object to its use, by messaging us on WhatsApp at {phone}. We will reply within 20 business days.',
      ],
    },
    {
      heading: 'Changes to this notice',
      paragraphs: [
        'We will post any changes on this page, with the date they were made.',
      ],
    },
  ],
} satisfies PrivacyCopy;
