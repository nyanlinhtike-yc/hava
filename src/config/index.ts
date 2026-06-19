export const APP_NAME = 'Hava';
export const DEFAULT_LOCALE = 'en';
export const SUPPORTED_LOCALES = ['en', 'my'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
