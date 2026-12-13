export const langs = ['es', 'en', 'fr', 'it'] as const;
export type Lang = (typeof langs)[number];

export type ServiceId = 'ramos' | 'arreglos' | 'eventos' | 'suscripciones';

export interface HomeCopy {
  meta: { title: string; description: string };
  a11y: { skipToContent: string; languageNav: string };
  hero: { eyebrow: string; title: string; imageAlt: string; primaryCta: string; secondaryCta: string };
  services: { title: string; items: { id: ServiceId; name: string; text: string; imageAlt: string }[] };
  visit: { title: string; hoursLabel: string; hours: string; whatsappLabel: string; locationLabel: string };
  shop: { title: string; text: string };
  footer: { follow: string; credit: string };
  whatsappMessage: string;
}

export interface PrivacyCopy {
  meta: { title: string; description: string };
  linkLabel: string;
  updatedLabel: string;
  back: string;
  sections: { heading: string; paragraphs: string[] }[];
}
