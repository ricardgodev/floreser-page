export const langs = ['es', 'en', 'fr', 'it'] as const;
export type Lang = (typeof langs)[number];
export const langNames: Record<Lang, string> = { es: 'Español', en: 'English', fr: 'Français', it: 'Italiano' };
export const path = (l: Lang) => (l === 'es' ? '/' : `/${l}/`);

export const links = {
  facebook: 'https://www.facebook.com/FloreSerGDL/',
  instagram: 'https://www.instagram.com/flore.ser.diseno/',
};
export const wa = (msg: string) => `https://wa.me/525661356568?text=${encodeURIComponent(msg)}`;

type Copy = {
  wa: string; waMsg: string; title: string; desc: string; tagline: string; lead: string; cta: string;
  servicesTitle: string; services: { name: string; text: string }[];
  infoTitle: string; hoursLabel: string; hours: string; whereLabel: string; where: string;
  shopTitle: string; shopText: string; follow: string; placeholder: string; footer: string;
};

export const t: Record<Lang, Copy> = {
  es: {
    wa: 'Escríbenos por WhatsApp', waMsg: 'Hola FloreSer, me gustaría hacer un pedido.',
    title: 'FloreSer GDL · Florería en Zapopan', desc: 'Ramos, arreglos florales, eventos y suscripciones en Zapopan, Jalisco. Abierto 24/7.',
    tagline: 'Florería en Zapopan, Jalisco', lead: 'Diseño floral para cada momento: ramos, arreglos, eventos y flores frescas cada semana.',
    cta: 'Escríbenos en Instagram',
    servicesTitle: 'Lo que hacemos',
    services: [
      { name: 'Ramos', text: 'Ramos a mano para regalar, celebrar o decir lo que no cabe en palabras.' },
      { name: 'Arreglos florales', text: 'Arreglos para casa, oficina, aniversarios y condolencias.' },
      { name: 'Eventos', text: 'Bodas, XV años, bautizos y eventos corporativos.' },
      { name: 'Suscripciones', text: 'Flores frescas en tu puerta cada semana o cada mes.' },
    ],
    infoTitle: 'Visítanos', hoursLabel: 'Horario', hours: 'Abierto 24 horas, los 7 días', whereLabel: 'Ubicación', where: 'Zapopan, Jalisco, México',
    shopTitle: 'Tienda en línea', shopText: 'Muy pronto podrás pedir tus flores aquí mismo.', follow: 'Síguenos',
    placeholder: 'Contenido provisional', footer: 'Sitio por RKD Labs',
  },
  en: {
    wa: 'Message us on WhatsApp', waMsg: "Hi FloreSer, I'd like to place an order.",
    title: 'FloreSer GDL · Florist in Zapopan', desc: 'Bouquets, floral arrangements, events and subscriptions in Zapopan, Jalisco. Open 24/7.',
    tagline: 'Florist in Zapopan, Jalisco', lead: 'Floral design for every moment: bouquets, arrangements, events and fresh flowers every week.',
    cta: 'Message us on Instagram',
    servicesTitle: 'What we do',
    services: [
      { name: 'Bouquets', text: 'Hand-tied bouquets to give, celebrate, or say what words cannot.' },
      { name: 'Floral arrangements', text: 'Arrangements for home, office, anniversaries and sympathy.' },
      { name: 'Events', text: 'Weddings, quinceañeras, baptisms and corporate events.' },
      { name: 'Subscriptions', text: 'Fresh flowers at your door every week or month.' },
    ],
    infoTitle: 'Visit us', hoursLabel: 'Hours', hours: 'Open 24 hours, 7 days a week', whereLabel: 'Location', where: 'Zapopan, Jalisco, Mexico',
    shopTitle: 'Online shop', shopText: 'Soon you will be able to order your flowers right here.', follow: 'Follow us',
    placeholder: 'Placeholder content', footer: 'Site by RKD Labs',
  },
  fr: {
    wa: 'Écrivez-nous sur WhatsApp', waMsg: 'Bonjour FloreSer, je voudrais passer une commande.',
    title: 'FloreSer GDL · Fleuriste à Zapopan', desc: 'Bouquets, compositions florales, événements et abonnements à Zapopan, Jalisco. Ouvert 24h/24, 7j/7.',
    tagline: 'Fleuriste à Zapopan, Jalisco', lead: 'Art floral pour chaque moment : bouquets, compositions, événements et fleurs fraîches chaque semaine.',
    cta: 'Écrivez-nous sur Instagram',
    servicesTitle: 'Nos créations',
    services: [
      { name: 'Bouquets', text: 'Bouquets faits main pour offrir, célébrer ou dire ce que les mots ne disent pas.' },
      { name: 'Compositions florales', text: 'Pour la maison, le bureau, les anniversaires et les condoléances.' },
      { name: 'Événements', text: 'Mariages, quinceañeras, baptêmes et événements d’entreprise.' },
      { name: 'Abonnements', text: 'Des fleurs fraîches livrées chaque semaine ou chaque mois.' },
    ],
    infoTitle: 'Nous trouver', hoursLabel: 'Horaires', hours: 'Ouvert 24h/24, 7j/7', whereLabel: 'Adresse', where: 'Zapopan, Jalisco, Mexique',
    shopTitle: 'Boutique en ligne', shopText: 'Bientôt, vous pourrez commander vos fleurs ici même.', follow: 'Suivez-nous',
    placeholder: 'Contenu provisoire', footer: 'Site par RKD Labs',
  },
  it: {
    wa: 'Scrivici su WhatsApp', waMsg: 'Ciao FloreSer, vorrei fare un ordine.',
    title: 'FloreSer GDL · Fiorista a Zapopan', desc: 'Bouquet, composizioni floreali, eventi e abbonamenti a Zapopan, Jalisco. Aperto 24/7.',
    tagline: 'Fiorista a Zapopan, Jalisco', lead: 'Design floreale per ogni momento: bouquet, composizioni, eventi e fiori freschi ogni settimana.',
    cta: 'Scrivici su Instagram',
    servicesTitle: 'Cosa facciamo',
    services: [
      { name: 'Bouquet', text: 'Bouquet fatti a mano per regalare, festeggiare o dire ciò che le parole non dicono.' },
      { name: 'Composizioni floreali', text: 'Per casa, ufficio, anniversari e condoglianze.' },
      { name: 'Eventi', text: 'Matrimoni, quinceañera, battesimi ed eventi aziendali.' },
      { name: 'Abbonamenti', text: 'Fiori freschi a casa tua ogni settimana o ogni mese.' },
    ],
    infoTitle: 'Dove siamo', hoursLabel: 'Orari', hours: 'Aperto 24 ore su 24, 7 giorni su 7', whereLabel: 'Posizione', where: 'Zapopan, Jalisco, Messico',
    shopTitle: 'Negozio online', shopText: 'Presto potrai ordinare i tuoi fiori proprio qui.', follow: 'Seguici',
    placeholder: 'Contenuto provvisorio', footer: 'Sito di RKD Labs',
  },
};
