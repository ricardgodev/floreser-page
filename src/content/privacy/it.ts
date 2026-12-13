import type { PrivacyCopy } from '../types';

export default {
  meta: { title: 'Informativa sulla privacy', description: 'Come FloreSer GDL tratta i tuoi dati personali.' },
  linkLabel: 'Informativa sulla privacy',
  updatedLabel: 'Ultimo aggiornamento',
  back: 'Torna alla home',
  sections: [
    {
      heading: 'Titolare',
      paragraphs: [
        'FloreSer GDL, con sede a {place}, è titolare del trattamento dei tuoi dati personali. Contatto: WhatsApp {phone}.',
      ],
    },
    {
      heading: 'Dati raccolti',
      paragraphs: [
        'Questo sito non ha moduli, account né cookie, e non raccoglie dati personali di per sé.',
        'Se ci scrivi su WhatsApp, Instagram o Facebook, possiamo ricevere il tuo nome, numero di telefono, indirizzo di consegna e i dettagli del tuo ordine, solo perché sei tu a condividerli.',
      ],
    },
    {
      heading: 'Come li usiamo',
      paragraphs: [
        'Usiamo questi dati solo per risponderti, preparare e consegnare il tuo ordine e seguirlo. Non li vendiamo né li usiamo per pubblicità di terzi.',
      ],
    },
    {
      heading: 'Terze parti',
      paragraphs: [
        'WhatsApp, Instagram e Facebook sono servizi di Meta e trattano i tuoi dati secondo le proprie informative sulla privacy.',
        'Il sito è ospitato su Cloudflare, che tratta dati tecnici come il tuo indirizzo IP per mostrare le pagine e proteggere il sito dagli abusi.',
      ],
    },
    {
      heading: 'Statistiche delle visite',
      paragraphs: [
        'Contiamo le visite in modo anonimo con Cloudflare Web Analytics, senza cookie e senza identificarti.',
      ],
    },
    {
      heading: 'I tuoi diritti',
      paragraphs: [
        'Puoi chiedere di accedere, rettificare o cancellare i tuoi dati, oppure opporti al loro uso, scrivendoci su WhatsApp al {phone}. Ti risponderemo entro 20 giorni lavorativi.',
      ],
    },
    {
      heading: 'Modifiche',
      paragraphs: [
        'Pubblicheremo eventuali modifiche su questa pagina, con la data di aggiornamento.',
      ],
    },
  ],
} satisfies PrivacyCopy;
