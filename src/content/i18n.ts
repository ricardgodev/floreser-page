import { langs, type Lang } from './types';

export { langs, type Lang };

export const langNames: Record<Lang, string> = { es: 'Español', en: 'English', fr: 'Français', it: 'Italiano' };
export const defaultLang: Lang = 'es';

export const homePath: Record<Lang, string> = { es: '/', en: '/en/', fr: '/fr/', it: '/it/' };
export const privacyPath: Record<Lang, string> = {
  es: '/privacidad/',
  en: '/en/privacy/',
  fr: '/fr/confidentialite/',
  it: '/it/privacy/',
};
