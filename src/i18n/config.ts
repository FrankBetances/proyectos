export type Locale = 'es' | 'en' | 'de';

export type RouteKey =
  | 'home'
  | 'via'
  | 'valeria'
  | 'descubre-con-lua'
  | 'lua'
  | 'construye-con-lua';

export const LOCALES: readonly Locale[] = ['es', 'en', 'de'] as const;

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
): { es: string; en: string; de: string; xDefault: string } {
  const es = `${siteUrl}${localizePath(routeKey, 'es', '')}`;
  const en = `${siteUrl}${localizePath(routeKey, 'en', '')}`;
  const de = `${siteUrl}${localizePath(routeKey, 'de', '')}`;
  return { es, en, de, xDefault: es };
}
