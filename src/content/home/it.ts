import type { HomeCopy } from '../types';

export default {
  meta: {
    title: 'FloreSer GDL · Fiorista a Zapopan',
    description: 'Bouquet, composizioni floreali, eventi e abbonamenti a Zapopan, Jalisco. Aperto 24/7.',
  },
  a11y: { skipToContent: 'Vai al contenuto', languageNav: 'Lingua' },
  hero: {
    eyebrow: 'Fiorista a Zapopan, Jalisco',
    title: 'Design floreale per ogni momento: bouquet, composizioni, eventi e fiori freschi ogni settimana.',
    imageAlt: 'Bouquet con ortensie rosa, rose lilla, garofani e dalie bianche',
    primaryCta: 'Scrivici su WhatsApp',
    secondaryCta: 'Scrivici su Instagram',
  },
  services: {
    title: 'Cosa facciamo',
    items: [
      { id: 'ramos', name: 'Bouquet', text: 'Bouquet fatti a mano per regalare, festeggiare o dire ciò che le parole non dicono.', imageAlt: 'Bouquet natalizio con dalie bianche, alstroemerie rosse e bacche' },
      { id: 'arreglos', name: 'Composizioni floreali', text: 'Per casa, ufficio, anniversari e condoglianze.', imageAlt: 'Due composizioni floreali in vasi di vetro su un tavolo' },
      { id: 'eventos', name: 'Eventi', text: 'Matrimoni, quinceañera, battesimi ed eventi aziendali.', imageAlt: 'Bouquet di rose corallo a un evento all’aperto' },
      { id: 'suscripciones', name: 'Abbonamenti', text: 'Fiori freschi a casa tua ogni settimana o ogni mese.', imageAlt: 'Girasoli, ortensie lilla e margherite' },
    ],
  },
  visit: { title: 'Dove siamo', hoursLabel: 'Orari', hours: 'Aperto 24 ore su 24, 7 giorni su 7', whatsappLabel: 'WhatsApp', locationLabel: 'Posizione' },
  shop: { title: 'Negozio online', text: 'Presto potrai ordinare i tuoi fiori proprio qui.' },
  footer: { follow: 'Seguici', credit: 'Sito di' },
  whatsappMessage: 'Ciao FloreSer, vorrei fare un ordine.',
} satisfies HomeCopy;
