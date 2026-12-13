import type { PrivacyCopy } from '../types';

export default {
  meta: { title: 'Aviso de privacidad', description: 'Cómo FloreSer GDL trata tus datos personales.' },
  linkLabel: 'Aviso de privacidad',
  updatedLabel: 'Última actualización',
  back: 'Volver al inicio',
  sections: [
    {
      heading: 'Responsable',
      paragraphs: [
        'FloreSer GDL, con domicilio en {place}, es responsable del tratamiento de tus datos personales. Contacto: WhatsApp {phone}.',
      ],
    },
    {
      heading: 'Qué datos recabamos',
      paragraphs: [
        'Este sitio no tiene formularios, cuentas ni cookies, y no recaba datos personales por sí mismo.',
        'Si nos escribes por WhatsApp, Instagram o Facebook, podemos recibir tu nombre, número de teléfono, dirección de entrega y los detalles de tu pedido, solo porque tú nos los compartes.',
      ],
    },
    {
      heading: 'Para qué los usamos',
      paragraphs: [
        'Usamos esos datos únicamente para atender tu mensaje, preparar y entregar tu pedido y darle seguimiento. No los vendemos ni los usamos para publicidad de terceros.',
      ],
    },
    {
      heading: 'Terceros',
      paragraphs: [
        'WhatsApp, Instagram y Facebook son servicios de Meta y tratan tus datos según sus propias políticas de privacidad.',
        'El sitio está alojado en Cloudflare, que procesa datos técnicos como tu dirección IP para entregar las páginas y proteger el sitio contra abusos.',
      ],
    },
    {
      heading: 'Estadísticas de visitas',
      paragraphs: [
        'Contamos las visitas de forma anónima con Cloudflare Web Analytics, sin cookies y sin identificarte.',
      ],
    },
    {
      heading: 'Tus derechos (ARCO)',
      paragraphs: [
        'Puedes pedir acceder, rectificar o cancelar tus datos, u oponerte a su uso, escribiéndonos por WhatsApp al {phone}. Te responderemos en un plazo máximo de 20 días hábiles.',
      ],
    },
    {
      heading: 'Cambios a este aviso',
      paragraphs: [
        'Publicaremos cualquier cambio en esta página, con su fecha de actualización.',
      ],
    },
  ],
} satisfies PrivacyCopy;
