import type { Lang } from './types';

/** Business facts shared by every language. Approved for public display. */
export const site = {
  name: 'FloreSer GDL',
  url: 'https://floreser.rkdlabs.dev',
  phoneE164: '+525661356568',
  phoneDisplay: '+52 56 6135 6568',
  social: {
    instagram: 'https://www.instagram.com/flore.ser.diseno/',
    facebook: 'https://www.facebook.com/FloreSerGDL/',
  },
  address: { locality: 'Zapopan', region: 'Jalisco', countryCode: 'MX' },
  ogImage: '/og.jpg',
  themeColor: '#1f2a5c',
  privacyUpdated: '2026-12-13',
  credit: { name: 'RKD Labs', url: 'https://rkdlabs.dev' },
} as const;

export const place: Record<Lang, string> = {
  es: 'Zapopan, Jalisco, México',
  en: 'Zapopan, Jalisco, Mexico',
  fr: 'Zapopan, Jalisco, Mexique',
  it: 'Zapopan, Jalisco, Messico',
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.phoneE164.replace('+', '')}?text=${encodeURIComponent(message)}`;
