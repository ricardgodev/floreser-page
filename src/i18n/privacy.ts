import type { Lang } from './t';

export const privacySlug: Record<Lang, string> = {
  es: '/privacidad/',
  en: '/en/privacy/',
  fr: '/fr/confidentialite/',
  it: '/it/privacy/',
};

export const updated = '2026-12-13';
export const phone = '+52 56 6135 6568';
export const place: Record<Lang, string> = {
  es: 'Zapopan, Jalisco, México',
  en: 'Zapopan, Jalisco, Mexico',
  fr: 'Zapopan, Jalisco, Mexique',
  it: 'Zapopan, Jalisco, Messico',
};

type Section = { h: string; p: string[] };
type Privacy = { link: string; title: string; desc: string; updatedLabel: string; back: string; sections: Section[] };

export const privacy: Record<Lang, Privacy> = {
  es: {
    link: 'Aviso de privacidad',
    title: 'Aviso de privacidad',
    desc: 'Cómo FloreSer GDL trata tus datos personales.',
    updatedLabel: 'Última actualización',
    back: 'Volver al inicio',
    sections: [
      { h: 'Responsable', p: ['FloreSer GDL, con domicilio en {place}, es responsable del tratamiento de tus datos personales. Contacto: WhatsApp {phone}.'] },
      { h: 'Qué datos recabamos', p: [
        'Este sitio no tiene formularios, cuentas ni cookies, y no recaba datos personales por sí mismo.',
        'Si nos escribes por WhatsApp, Instagram o Facebook, podemos recibir tu nombre, número de teléfono, dirección de entrega y los detalles de tu pedido, solo porque tú nos los compartes.',
      ] },
      { h: 'Para qué los usamos', p: ['Usamos esos datos únicamente para atender tu mensaje, preparar y entregar tu pedido y darle seguimiento. No los vendemos ni los usamos para publicidad de terceros.'] },
      { h: 'Terceros', p: [
        'WhatsApp, Instagram y Facebook son servicios de Meta y tratan tus datos según sus propias políticas de privacidad.',
        'El sitio está alojado en Cloudflare, que procesa datos técnicos como tu dirección IP para entregar las páginas y proteger el sitio contra abusos.',
      ] },
      { h: 'Estadísticas de visitas', p: ['Contamos las visitas de forma anónima con Cloudflare Web Analytics, sin cookies y sin identificarte.'] },
      { h: 'Tus derechos (ARCO)', p: ['Puedes pedir acceder, rectificar o cancelar tus datos, u oponerte a su uso, escribiéndonos por WhatsApp al {phone}. Te responderemos en un plazo máximo de 20 días hábiles.'] },
      { h: 'Cambios a este aviso', p: ['Publicaremos cualquier cambio en esta página, con su fecha de actualización.'] },
    ],
  },
  en: {
    link: 'Privacy notice',
    title: 'Privacy notice',
    desc: 'How FloreSer GDL handles your personal data.',
    updatedLabel: 'Last updated',
    back: 'Back to home',
    sections: [
      { h: 'Who is responsible', p: ['FloreSer GDL, located in {place}, is responsible for your personal data. Contact: WhatsApp {phone}.'] },
      { h: 'What we collect', p: [
        'This site has no forms, accounts or cookies, and does not collect personal data by itself.',
        'If you message us on WhatsApp, Instagram or Facebook, we may receive your name, phone number, delivery address and order details, only because you share them with us.',
      ] },
      { h: 'How we use it', p: ['We use that data only to reply to you, prepare and deliver your order, and follow up on it. We do not sell it or use it for third-party advertising.'] },
      { h: 'Third parties', p: [
        'WhatsApp, Instagram and Facebook are Meta services and handle your data under their own privacy policies.',
        'The site is hosted on Cloudflare, which processes technical data such as your IP address to serve the pages and protect the site from abuse.',
      ] },
      { h: 'Visit statistics', p: ['We count visits anonymously with Cloudflare Web Analytics, without cookies and without identifying you.'] },
      { h: 'Your rights', p: ['You can ask to access, correct or delete your data, or object to its use, by messaging us on WhatsApp at {phone}. We will reply within 20 business days.'] },
      { h: 'Changes to this notice', p: ['We will post any changes on this page, with the date they were made.'] },
    ],
  },
  fr: {
    link: 'Politique de confidentialité',
    title: 'Politique de confidentialité',
    desc: 'Comment FloreSer GDL traite vos données personnelles.',
    updatedLabel: 'Dernière mise à jour',
    back: 'Retour à l’accueil',
    sections: [
      { h: 'Responsable', p: ['FloreSer GDL, situé à {place}, est responsable du traitement de vos données personnelles. Contact : WhatsApp {phone}.'] },
      { h: 'Données collectées', p: [
        'Ce site n’a ni formulaires, ni comptes, ni cookies, et ne collecte aucune donnée personnelle par lui-même.',
        'Si vous nous écrivez sur WhatsApp, Instagram ou Facebook, nous pouvons recevoir votre nom, votre numéro de téléphone, votre adresse de livraison et les détails de votre commande, uniquement parce que vous nous les communiquez.',
      ] },
      { h: 'Utilisation', p: ['Nous utilisons ces données uniquement pour vous répondre, préparer et livrer votre commande et en assurer le suivi. Nous ne les vendons pas et ne les utilisons pas pour de la publicité de tiers.'] },
      { h: 'Tiers', p: [
        'WhatsApp, Instagram et Facebook sont des services de Meta et traitent vos données selon leurs propres politiques de confidentialité.',
        'Le site est hébergé par Cloudflare, qui traite des données techniques comme votre adresse IP pour afficher les pages et protéger le site contre les abus.',
      ] },
      { h: 'Statistiques de visite', p: ['Nous comptons les visites de manière anonyme avec Cloudflare Web Analytics, sans cookies et sans vous identifier.'] },
      { h: 'Vos droits', p: ['Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation, en nous écrivant sur WhatsApp au {phone}. Nous répondrons sous 20 jours ouvrables.'] },
      { h: 'Modifications', p: ['Toute modification sera publiée sur cette page, avec sa date de mise à jour.'] },
    ],
  },
  it: {
    link: 'Informativa sulla privacy',
    title: 'Informativa sulla privacy',
    desc: 'Come FloreSer GDL tratta i tuoi dati personali.',
    updatedLabel: 'Ultimo aggiornamento',
    back: 'Torna alla home',
    sections: [
      { h: 'Titolare', p: ['FloreSer GDL, con sede a {place}, è titolare del trattamento dei tuoi dati personali. Contatto: WhatsApp {phone}.'] },
      { h: 'Dati raccolti', p: [
        'Questo sito non ha moduli, account né cookie, e non raccoglie dati personali di per sé.',
        'Se ci scrivi su WhatsApp, Instagram o Facebook, possiamo ricevere il tuo nome, numero di telefono, indirizzo di consegna e i dettagli del tuo ordine, solo perché sei tu a condividerli.',
      ] },
      { h: 'Come li usiamo', p: ['Usiamo questi dati solo per risponderti, preparare e consegnare il tuo ordine e seguirlo. Non li vendiamo né li usiamo per pubblicità di terzi.'] },
      { h: 'Terze parti', p: [
        'WhatsApp, Instagram e Facebook sono servizi di Meta e trattano i tuoi dati secondo le proprie informative sulla privacy.',
        'Il sito è ospitato su Cloudflare, che tratta dati tecnici come il tuo indirizzo IP per mostrare le pagine e proteggere il sito dagli abusi.',
      ] },
      { h: 'Statistiche delle visite', p: ['Contiamo le visite in modo anonimo con Cloudflare Web Analytics, senza cookie e senza identificarti.'] },
      { h: 'I tuoi diritti', p: ['Puoi chiedere di accedere, rettificare o cancellare i tuoi dati, oppure opporti al loro uso, scrivendoci su WhatsApp al {phone}. Ti risponderemo entro 20 giorni lavorativi.'] },
      { h: 'Modifiche', p: ['Pubblicheremo eventuali modifiche su questa pagina, con la data di aggiornamento.'] },
    ],
  },
};
