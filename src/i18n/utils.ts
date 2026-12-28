/**
 * i18n utilities (see theme/i18n per the master theme spec).
 * - Default locale `en` renders at the site root (no prefix).
 * - Missing keys in any locale fall back to English.
 * - `ar` is RTL; `getDir()` reports text direction for each locale.
 */
export const SUPPORTED_LOCALES = [
  'en', 'hi', 'es', 'ru', 'fr', 'nl', 'de', 'it', 'pt', 'bn', 'ja', 'ko', 'ms',
  'pl', 'id', 'ar', 'bg', 'tr', 'sv',
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const RTL_LOCALES: Locale[] = ['ar'];

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getDir(locale: Locale): 'ltr' | 'rtl' {
  return RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';
}

export function getLangTag(locale: Locale): string {
  const tags: Record<Locale, string> = {
    en: 'en', hi: 'hi', es: 'es', ru: 'ru', fr: 'fr', nl: 'nl', de: 'de', it: 'it',
    pt: 'pt', bn: 'bn', ja: 'ja', ko: 'ko', ms: 'ms', pl: 'pl', id: 'id',
    ar: 'ar', bg: 'bg', tr: 'tr', sv: 'sv',
  };
  return tags[locale];
}

/** Locale display names used in the language switcher. */
export const LOCALE_NAMES: Record<Locale, { native: string; english: string; flag: string }> = {
  en: { native: 'English', english: 'English', flag: '🇺🇸' },
  hi: { native: 'हिन्दी', english: 'Hindi', flag: '🇮🇳' },
  es: { native: 'Español', english: 'Spanish', flag: '🇪🇸' },
  ru: { native: 'Русский', english: 'Russian', flag: '🇷🇺' },
  fr: { native: 'Français', english: 'French', flag: '🇫🇷' },
  nl: { native: 'Nederlands', english: 'Dutch', flag: '🇳🇱' },
  de: { native: 'Deutsch', english: 'German', flag: '🇩🇪' },
  it: { native: 'Italiano', english: 'Italian', flag: '🇮🇹' },
  pt: { native: 'Português', english: 'Portuguese', flag: '🇧🇷' },
  bn: { native: 'বাংলা', english: 'Bengali', flag: '🇧🇩' },
  ja: { native: '日本語', english: 'Japanese', flag: '🇯🇵' },
  ko: { native: '한국어', english: 'Korean', flag: '🇰🇷' },
  ms: { native: 'Bahasa Melayu', english: 'Malay', flag: '🇲🇾' },
  pl: { native: 'Polski', english: 'Polish', flag: '🇵🇱' },
  id: { native: 'Bahasa Indonesia', english: 'Indonesian', flag: '🇮🇩' },
  ar: { native: 'العربية', english: 'Arabic', flag: '🇸🇦' },
  bg: { native: 'Български', english: 'Bulgarian', flag: '🇧🇬' },
  tr: { native: 'Türkçe', english: 'Turkish', flag: '🇹🇷' },
  sv: { native: 'Svenska', english: 'Swedish', flag: '🇸🇪' },
};

export const SITE_URL = 'https://chinesebabypredictor.com';

/**
 * Locale-aware tool slugs with fully localized page variants for every locale.
 * Includes the Wave-1 specialized spokes and the Wave-2 cusp checker.
 * These are the ONLY route segments the language switcher preserves when
 * switching locale; anything else (legal pages, blog posts, unlocalized Wave-3 tools)
 * gracefully falls back to the localized home so no dead clicks are possible.
 */
export const LOCALIZED_TOOL_SLUGS = [
  'chinese-gender-predictor',
  'chinese-gender-chart',
  'gender-planner',
  'lunar-age-calculator',
  'mayan-gender-predictor',
  'due-date-calculator',
  'gender-quiz',
  'cusp-conception-date-checker',
  'chinese-gender-planner-ttc',
  'ivf-chinese-gender-predictor',
  'test-past-pregnancies-calculator',
  'chinese-gender-calendar-2027',
  'chinese-gender-calendar-2028',
] as const;

/** All tool route segments — single registry (every tool localizes). */
export const ALL_TOOL_SLUGS: Array<(typeof LOCALIZED_TOOL_SLUGS)[number]> = [
  ...LOCALIZED_TOOL_SLUGS,
];

/**
 * Build a localized URL path.
 *   localizedPath('chinese-gender-chart/', 'es') → '/es/chinese-gender-chart/'
 *   localizedPath('chinese-gender-chart/', 'en') → '/chinese-gender-chart/'
 */
export function localizedPath(path: string, locale: Locale): string {
  let clean = path.startsWith('/') ? path.slice(1) : path;
  if (clean && !clean.endsWith('/') && !clean.includes('.') && !clean.includes('?')) {
    clean = `${clean}/`;
  }
  if (locale === DEFAULT_LOCALE) return clean === '' ? '/' : `/${clean}`;
  return clean === '' ? `/${locale}/` : `/${locale}/${clean}`;
}

/**
 * Footer/legal information routes, English cluster pages, and unlocalized tools exist only in EN.
 * A localized href to one of these would 404, so they always resolve to the EN canonical URL.
 * Blog listings and posts localize ONLY for locales with a translated blog
 * (src/content/blog/<lang>/); every other locale keeps EN blog links so no
 * internal href ever points at a page that is not rendered.
 */
const EN_ONLY_PATH =
  /^(about-us|contact-us|sitemap|privacy|terms|lunar-age-\d+|blood-renewal-gender-predictor|mayan-gender-predictor-calculator)(\/|$)/;

/** Blog posts that only exist in English (not translated into non-English locales). */
export const EN_ONLY_BLOG_SLUGS: string[] = [
  // Former EN-only duplicates (twins / calculators-disagree) were folded
  // into their translated counterparts and deleted 28 Dec 2026; their
  // URLs 301 via vercel.json.
];

/** Locales whose blog is fully translated (16 posts under src/content/blog/<lang>/). */
export const BLOG_FULL_LOCALES: Locale[] = ['es', 'fr', 'nl', 'ru', 'hi', 'it', 'pt', 'pl', 'ar', 'tr', 'id'];

/** Locales without a translated blog / wave-1 tool strips (EN fallback content). */
export const TIER2_LOCALES: Locale[] = ['de', 'bn', 'ja', 'ko', 'ms', 'bg', 'sv'];

/**
 * Wave-1 spokes whose strings exist only for BLOG_FULL_LOCALES
 * (src/i18n/tools.locales.ts). In TIER2_LOCALES these routes render the
 * English page verbatim, so they must not be advertised as localized
 * equivalents (hreflang / sitemap / internal links) — Google folded them
 * into the EN canonical ("Duplicate, Google chose different canonical").
 * The cusp checker is excluded: it has a translated strip for every locale.
 */
export const UNTRANSLATED_TIER2_SLUGS = [
  'ivf-chinese-gender-predictor',
  'test-past-pregnancies-calculator',
  'chinese-gender-calendar-2027',
  'chinese-gender-calendar-2028',
  'chinese-gender-planner-ttc',
];

export function safeLocalizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path.slice(1) : path;
  if (EN_ONLY_PATH.test(clean)) return localizedPath(clean, DEFAULT_LOCALE);
  if (
    TIER2_LOCALES.includes(locale) &&
    UNTRANSLATED_TIER2_SLUGS.some((s) => clean === s || clean === `${s}/`)
  ) {
    return localizedPath(clean, DEFAULT_LOCALE);
  }
  if (/^blog(\/|$)/.test(clean)) {
    if (locale !== DEFAULT_LOCALE && !BLOG_FULL_LOCALES.includes(locale)) {
      return localizedPath(clean, DEFAULT_LOCALE);
    }
    if (EN_ONLY_BLOG_SLUGS.some((s) => clean === `blog/${s}` || clean === `blog/${s}/`)) {
      return localizedPath(clean, DEFAULT_LOCALE);
    }
    if (clean.startsWith('blog/chinese-gender-predictor-india-pcpndt') && locale !== 'hi' && locale !== 'en') {
      return localizedPath(clean, DEFAULT_LOCALE);
    }
  }
  return localizedPath(clean, locale);
}

/**
 * List of canonical alternates for hreflang/sitemap use.
 * Returns fully qualified absolute URLs (https://chinesebabypredictor.com/...)
 * with trailing slashes, matching canonical tags 1:1.
 * An `x-default` alternate (the canonical EN URL) is always appended.
 */
export function alternatePaths(path: string, base: string = SITE_URL): Array<{ hreflang: string; href: string }> {
  const clean = path.startsWith('/') ? path.slice(1) : path;
  const toAbs = (p: string) => {
    const u = new URL(p, base).href;
    return u.endsWith('/') ? u : `${u}/`;
  };

  if (EN_ONLY_PATH.test(clean)) {
    const enUrl = toAbs(localizedPath(clean, DEFAULT_LOCALE));
    return [
      { hreflang: 'en', href: enUrl },
      { hreflang: 'x-default', href: enUrl },
    ];
  }

  if (/^blog\/.+/.test(clean)) {
    if (/^blog\/\d+(\/|$)/.test(clean) || EN_ONLY_BLOG_SLUGS.some((s) => clean === `blog/${s}` || clean === `blog/${s}/`)) {
      const enUrl = toAbs(localizedPath(clean, DEFAULT_LOCALE));
      return [
        { hreflang: 'en', href: enUrl },
        { hreflang: 'x-default', href: enUrl },
      ];
    }
    if (clean.startsWith('blog/chinese-gender-predictor-india-pcpndt')) {
      const enUrl = toAbs(localizedPath(clean, DEFAULT_LOCALE));
      const hiUrl = toAbs(localizedPath(clean, 'hi'));
      return [
        { hreflang: 'en', href: enUrl },
        { hreflang: 'hi', href: hiUrl },
        { hreflang: 'x-default', href: enUrl },
      ];
    }
    const locales: Locale[] = [DEFAULT_LOCALE, ...BLOG_FULL_LOCALES];
    return [
      ...locales.map((loc) => ({
        hreflang: loc,
        href: toAbs(localizedPath(clean, loc)),
      })),
      { hreflang: 'x-default', href: toAbs(localizedPath(clean, DEFAULT_LOCALE)) },
    ];
  }

  if (clean === 'blog' || clean === 'blog/') {
    const locales: Locale[] = [DEFAULT_LOCALE, ...BLOG_FULL_LOCALES];
    return [
      ...locales.map((loc) => ({
        hreflang: loc,
        href: toAbs(localizedPath(clean, loc)),
      })),
      { hreflang: 'x-default', href: toAbs(localizedPath(clean, DEFAULT_LOCALE)) },
    ];
  }

  const isUntranslatedTier2 = UNTRANSLATED_TIER2_SLUGS.some(
    (s) => clean === s || clean === `${s}/`,
  );
  const locales = isUntranslatedTier2
    ? SUPPORTED_LOCALES.filter((loc) => !TIER2_LOCALES.includes(loc))
    : SUPPORTED_LOCALES;
  return [
    ...locales.map((loc) => ({
      hreflang: loc,
      href: toAbs(localizedPath(clean, loc)),
    })),
    { hreflang: 'x-default', href: toAbs(localizedPath(clean, DEFAULT_LOCALE)) },
  ];
}
