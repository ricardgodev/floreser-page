import type { HomeCopy } from '../types';

export default {
  meta: {
    title: 'FloreSer GDL · Florería en Zapopan',
    description: 'Ramos, arreglos florales, eventos y suscripciones en Zapopan, Jalisco. Abierto 24/7.',
  },
  a11y: { skipToContent: 'Saltar al contenido', languageNav: 'Idioma' },
  hero: {
    eyebrow: 'Florería en Zapopan, Jalisco',
    title: 'Diseño floral para cada momento: ramos, arreglos, eventos y flores frescas cada semana.',
    imageAlt: 'Ramo con hortensias rosas, rosas lilas, claveles y dalias blancas',
    primaryCta: 'Escríbenos por WhatsApp',
    secondaryCta: 'Escríbenos en Instagram',
  },
  services: {
    title: 'Lo que hacemos',
    items: [
      { id: 'ramos', name: 'Ramos', text: 'Ramos a mano para regalar, celebrar o decir lo que no cabe en palabras.', imageAlt: 'Ramo navideño con dalias blancas, alstroemerias rojas y bayas' },
      { id: 'arreglos', name: 'Arreglos florales', text: 'Arreglos para casa, oficina, aniversarios y condolencias.', imageAlt: 'Dos arreglos florales en floreros de vidrio sobre una mesa' },
      { id: 'eventos', name: 'Eventos', text: 'Bodas, XV años, bautizos y eventos corporativos.', imageAlt: 'Ramo de rosas color coral en un evento al aire libre' },
      { id: 'suscripciones', name: 'Suscripciones', text: 'Flores frescas en tu puerta cada semana o cada mes.', imageAlt: 'Girasoles, hortensias lilas y margaritas' },
    ],
  },
  visit: { title: 'Visítanos', hoursLabel: 'Horario', hours: 'Abierto 24 horas, los 7 días', whatsappLabel: 'WhatsApp', locationLabel: 'Ubicación' },
  shop: { title: 'Tienda en línea', text: 'Muy pronto podrás pedir tus flores aquí mismo.' },
  footer: { follow: 'Síguenos', credit: 'Sitio por' },
  whatsappMessage: 'Hola FloreSer, me gustaría hacer un pedido.',
} satisfies HomeCopy;
