import type { Language } from '@/types';

/** A flat key -> string map for one language. */
export type Dictionary = Record<string, string>;

/** All translations keyed by language code. */
export type Translations = Record<Language, Dictionary>;
