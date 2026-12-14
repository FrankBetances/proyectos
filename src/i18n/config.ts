export type Locale = 'es' | 'en' | 'de' | 'pt';

export type RouteKey =
  | 'home'
  | 'via'
  | 'valeria'
  | 'descubre-con-lua'
  | 'lua'
  | 'construye-con-lua'
  | 'origen';

export const LOCALES: readonly Locale[] = ['es', 'en', 'de', 'pt'] as const;

export const LOCALE_META: Record<
  Locale,
  {
    code: string;
    label: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  es: {
    code: 'ES',
    label: 'Español',
    htmlLang: 'es',
    ogLocale: 'es_ES'
  },
  en: {
    code: 'EN',
    label: 'English',
    htmlLang: 'en',
    ogLocale: 'en_US'
  },
  de: {
    code: 'DE',
    label: 'Deutsch',
    htmlLang: 'de',
    ogLocale: 'de_DE'
  },
  pt: {
    code: 'PT',
    label: 'Português',
    htmlLang: 'pt',
    ogLocale: 'pt_PT'
  }
};

export function normalizeBaseUrl(rawBase: string): string {
  return rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
}

export function localizePath(
  routeKey: RouteKey,
  locale: Locale,
  baseUrl = '',
  hash?: string
): string {
  const cleanBase = normalizeBaseUrl(baseUrl);
  const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';

  if (routeKey === 'home') {
    const baseHome = locale === 'es' ? `${cleanBase}/` : `${cleanBase}/${locale}/`;
    return `${baseHome}${cleanHash}`;
  }

  const pagePath =
    locale === 'es' ? `${cleanBase}/${routeKey}/` : `${cleanBase}/${locale}/${routeKey}/`;
  return `${pagePath}${cleanHash}`;
}

export function getAlternateUrls(
  routeKey: RouteKey,
  siteUrl = 'https://earlifyhealth.com'
): { es: string; en: string; de: string; pt: string; xDefault: string } {
  const es = `${siteUrl}${localizePath(routeKey, 'es', '')}`;
  const en = `${siteUrl}${localizePath(routeKey, 'en', '')}`;
  const de = `${siteUrl}${localizePath(routeKey, 'de', '')}`;
  const pt = `${siteUrl}${localizePath(routeKey, 'pt', '')}`;
  return { es, en, de, pt, xDefault: es };
}
