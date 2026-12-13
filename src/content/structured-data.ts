import { site } from './site';
import { homePath, type Lang } from './i18n';
import { home } from './home';

/** schema.org Florist (a LocalBusiness) for the home pages. */
export function floristJsonLd(lang: Lang) {
  const url = new URL(homePath[lang], site.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Florist',
    '@id': `${site.url}/#business`,
    name: site.name,
    description: home[lang].meta.description,
    url,
    image: new URL(site.ogImage, site.url).href,
    telephone: site.phoneE164,
    inLanguage: lang,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: site.address.locality,
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    }],
    sameAs: [site.social.instagram, site.social.facebook],
  };
}
