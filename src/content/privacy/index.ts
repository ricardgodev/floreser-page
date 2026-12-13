import type { PrivacyCopy, Lang } from '../types';
import es from './es';
import en from './en';
import fr from './fr';
import it from './it';

export const privacy: Record<Lang, PrivacyCopy> = { es, en, fr, it };
