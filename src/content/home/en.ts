import type { HomeCopy } from '../types';

export default {
  meta: {
    title: 'FloreSer GDL · Florist in Zapopan',
    description: 'Bouquets, floral arrangements, events and subscriptions in Zapopan, Jalisco. Open 24/7.',
  },
  a11y: { skipToContent: 'Skip to content', languageNav: 'Language' },
  hero: {
    eyebrow: 'Florist in Zapopan, Jalisco',
    title: 'Floral design for every moment: bouquets, arrangements, events and fresh flowers every week.',
    imageAlt: 'Bouquet with pink hydrangeas, lilac roses, carnations and white dahlias',
    primaryCta: 'Message us on WhatsApp',
    secondaryCta: 'Message us on Instagram',
  },
  services: {
    title: 'What we do',
    items: [
      { id: 'ramos', name: 'Bouquets', text: 'Hand-tied bouquets to give, celebrate, or say what words cannot.', imageAlt: 'Festive bouquet with white dahlias, red alstroemerias and berries' },
      { id: 'arreglos', name: 'Floral arrangements', text: 'Arrangements for home, office, anniversaries and sympathy.', imageAlt: 'Two floral arrangements in glass vases on a table' },
      { id: 'eventos', name: 'Events', text: 'Weddings, quinceañeras, baptisms and corporate events.', imageAlt: 'Bouquet of coral roses at an outdoor event' },
      { id: 'suscripciones', name: 'Subscriptions', text: 'Fresh flowers at your door every week or month.', imageAlt: 'Sunflowers, lilac hydrangeas and daisies' },
    ],
  },
  visit: { title: 'Visit us', hoursLabel: 'Hours', hours: 'Open 24 hours, 7 days a week', whatsappLabel: 'WhatsApp', locationLabel: 'Location' },
  shop: { title: 'Online shop', text: 'Soon you will be able to order your flowers right here.' },
  footer: { follow: 'Follow us', credit: 'Site by' },
  whatsappMessage: "Hi FloreSer, I'd like to place an order.",
} satisfies HomeCopy;
