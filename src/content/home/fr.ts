import type { HomeCopy } from '../types';

export default {
  meta: {
    title: 'FloreSer GDL · Fleuriste à Zapopan',
    description: 'Bouquets, compositions florales, événements et abonnements à Zapopan, Jalisco. Ouvert 24h/24, 7j/7.',
  },
  a11y: { skipToContent: 'Aller au contenu', languageNav: 'Langue' },
  hero: {
    eyebrow: 'Fleuriste à Zapopan, Jalisco',
    title: 'Art floral pour chaque moment : bouquets, compositions, événements et fleurs fraîches chaque semaine.',
    imageAlt: 'Bouquet d’hortensias roses, de roses lilas, d’œillets et de dahlias blancs',
    primaryCta: 'Écrivez-nous sur WhatsApp',
    secondaryCta: 'Écrivez-nous sur Instagram',
  },
  services: {
    title: 'Nos créations',
    items: [
      { id: 'ramos', name: 'Bouquets', text: 'Bouquets faits main pour offrir, célébrer ou dire ce que les mots ne disent pas.', imageAlt: 'Bouquet festif de dahlias blancs, d’alstroemerias rouges et de baies' },
      { id: 'arreglos', name: 'Compositions florales', text: 'Pour la maison, le bureau, les anniversaires et les condoléances.', imageAlt: 'Deux compositions florales dans des vases en verre sur une table' },
      { id: 'eventos', name: 'Événements', text: 'Mariages, quinceañeras, baptêmes et événements d’entreprise.', imageAlt: 'Bouquet de roses corail lors d’un événement en plein air' },
      { id: 'suscripciones', name: 'Abonnements', text: 'Des fleurs fraîches livrées chaque semaine ou chaque mois.', imageAlt: 'Tournesols, hortensias lilas et marguerites' },
    ],
  },
  visit: { title: 'Nous trouver', hoursLabel: 'Horaires', hours: 'Ouvert 24h/24, 7j/7', whatsappLabel: 'WhatsApp', locationLabel: 'Adresse' },
  shop: { title: 'Boutique en ligne', text: 'Bientôt, vous pourrez commander vos fleurs ici même.' },
  footer: { follow: 'Suivez-nous', credit: 'Site par' },
  whatsappMessage: 'Bonjour FloreSer, je voudrais passer une commande.',
} satisfies HomeCopy;
