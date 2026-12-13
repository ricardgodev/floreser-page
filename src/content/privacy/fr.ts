import type { PrivacyCopy } from '../types';

export default {
  meta: { title: 'Politique de confidentialité', description: 'Comment FloreSer GDL traite vos données personnelles.' },
  linkLabel: 'Politique de confidentialité',
  updatedLabel: 'Dernière mise à jour',
  back: 'Retour à l’accueil',
  sections: [
    {
      heading: 'Responsable',
      paragraphs: [
        'FloreSer GDL, situé à {place}, est responsable du traitement de vos données personnelles. Contact : WhatsApp {phone}.',
      ],
    },
    {
      heading: 'Données collectées',
      paragraphs: [
        'Ce site n’a ni formulaires, ni comptes, ni cookies, et ne collecte aucune donnée personnelle par lui-même.',
        'Si vous nous écrivez sur WhatsApp, Instagram ou Facebook, nous pouvons recevoir votre nom, votre numéro de téléphone, votre adresse de livraison et les détails de votre commande, uniquement parce que vous nous les communiquez.',
      ],
    },
    {
      heading: 'Utilisation',
      paragraphs: [
        'Nous utilisons ces données uniquement pour vous répondre, préparer et livrer votre commande et en assurer le suivi. Nous ne les vendons pas et ne les utilisons pas pour de la publicité de tiers.',
      ],
    },
    {
      heading: 'Tiers',
      paragraphs: [
        'WhatsApp, Instagram et Facebook sont des services de Meta et traitent vos données selon leurs propres politiques de confidentialité.',
        'Le site est hébergé par Cloudflare, qui traite des données techniques comme votre adresse IP pour afficher les pages et protéger le site contre les abus.',
      ],
    },
    {
      heading: 'Statistiques de visite',
      paragraphs: [
        'Nous comptons les visites de manière anonyme avec Cloudflare Web Analytics, sans cookies et sans vous identifier.',
      ],
    },
    {
      heading: 'Vos droits',
      paragraphs: [
        'Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation, en nous écrivant sur WhatsApp au {phone}. Nous répondrons sous 20 jours ouvrables.',
      ],
    },
    {
      heading: 'Modifications',
      paragraphs: [
        'Toute modification sera publiée sur cette page, avec sa date de mise à jour.',
      ],
    },
  ],
} satisfies PrivacyCopy;
