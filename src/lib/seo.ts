type Crumb = {
  name: string;
  path: string;
};

type SchemaNode = {
  '@type': string;
  [key: string]: unknown;
};

export const SITE_NAME = 'Dither Yuki';
export const SITE_VERSION = '1.0.0';
export const ORG_NAME = 'Vasdas';
export const ORG_NAME_MARK = 'Vasdas Studio';
export const ORG_LEGAL = 'Vasdas UAB';
export const ORG_URL = 'https://vasdas.studio';
export const ORG_EMAIL = 'support@ditheryuki.com';
export const ORG_REGISTRATION = '304949424';
export const DEFAULT_IMAGE_ALT =
  'Dither Yuki — dithered classical painting with the Yuki mascot, by Vasdas Studio';

/** Absolute OG/Twitter/Telegram share image path (1200×630 JPEG). */
export const SOCIAL_CARD_PATH = '/images/social-card.jpg';
export const SOCIAL_CARD_WIDTH = 1200;
export const SOCIAL_CARD_HEIGHT = 630;
export const SOCIAL_CARD_TYPE = 'image/jpeg';

/**
 * Core topical terms for meta keywords + schema.keywords.
 * Lead with marketing SEO themes from the product brief.
 */
export const DITHERING_KEYWORDS = [
  'dithering app',
  'pixel art dither',
  'palette editor',
  'error diffusion',
  'Bayer dithering',
  'seamless tiles',
  'sprite sheet tools',
  'dithering',
  'image dithering',
  'dither',
  'ordered dithering',
  'Floyd-Steinberg',
  'Floyd–Steinberg dithering',
  'Atkinson dithering',
  'Bayer matrix',
  'Jarvis Judice Ninke',
  'Stucki dithering',
  'Sierra dithering',
  'Burkes dithering',
  'Riemersma dithering',
  'blue noise dithering',
  'halftone',
  'stipple',
  'ASCII art',
  'ditherpunk',
  'pixel art',
  'color quantization',
  'Color Lab',
  'CMYK TIFF',
  'soft proof',
  'Gamedev workspace',
  'Dither Yuki',
  'Vasdas',
  'Vasdas Studio',
  'Vasdas UAB',
  'macOS dithering app',
  'Windows dithering software',
].join(', ');

/** Home meta description — keep under ~155 characters. */
export const DEFAULT_SITE_DESCRIPTION =
  'A focused desktop studio for dithering, palettes and layered pixel art. Exact error diffusion, Color Lab, Gamedev tools and CMYK TIFF export.';

/** Short share text for Telegram / WhatsApp / Discord — no brand repetition. */
export const DEFAULT_SOCIAL_TITLE = 'Dither & palette studio';
export const DEFAULT_SOCIAL_DESCRIPTION =
  'Exact error diffusion, Color Lab, Gamedev tools and CMYK TIFF export for macOS and Windows.';

export const HOME_TITLE =
  'Dither Yuki — Dither & Palette Studio for macOS and Windows';

export const FEATURES_TITLE =
  'Dither Yuki Features — Dithering, Color Lab, Gamedev & Export';
export const FEATURES_DESCRIPTION =
  'Explore Dither Yuki: exact error diffusion, Color Lab, layers, Gamedev tiles and sprites, soft proof, CMYK TIFF export, and FAQ.';

export const LICENSE_TITLE = 'Dither Yuki License & EULA — Vasdas UAB';
export const LICENSE_DESCRIPTION =
  'End User License Agreement for Dither Yuki by Vasdas UAB. One-time purchase on Mac App Store and Microsoft Store, plus third-party notices.';

export const PRIVACY_TITLE = 'Dither Yuki Privacy Policy — Vasdas UAB';
export const PRIVACY_DESCRIPTION =
  'Website and Application privacy policies for Dither Yuki by Vasdas UAB. Local app processing; no first-party analytics on the site or in the app.';

export const SUPPORT_TITLE = 'Dither Yuki Support — Vasdas UAB';
export const SUPPORT_DESCRIPTION =
  'Support for Dither Yuki by Vasdas UAB. Email, phone, and postal contact for app help, refunds, and Mac App Store or Microsoft Store purchases.';

export function originOf(site: URL | undefined) {
  return site ?? new URL('https://ditheryuki.com');
}

export function organizationSchema(site: URL | undefined): SchemaNode {
  const origin = originOf(site);
  return {
    '@type': 'Organization',
    name: ORG_NAME,
    alternateName: [ORG_NAME_MARK, 'Vasdas Studio', ORG_LEGAL],
    legalName: ORG_LEGAL,
    description:
      'Vasdas Studio is an independent software studio based in Vilnius, Lithuania. Publisher: Vasdas UAB. We create software for creative work, digital exploration and new ways of working with visual media.',
    url: ORG_URL,
    email: ORG_EMAIL,
    logo: new URL('/android-chrome-512.png', origin).href,
    image: new URL(SOCIAL_CARD_PATH, origin).href,
    sameAs: [ORG_URL],
    identifier: {
      '@type': 'PropertyValue',
      name: 'Lithuanian company registration number',
      value: ORG_REGISTRATION,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Giedraičių g. 39',
      addressLocality: 'Vilnius',
      addressCountry: 'LT',
      addressRegion: 'Europe',
    },
  };
}

export function breadcrumbSchema(site: URL | undefined, crumbs: Crumb[]) {
  const origin = originOf(site);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, origin).href,
    })),
  };
}

export function faqPageSchema(
  items: Array<{ q: string; a: string }>,
): SchemaNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function softwareApplicationSchema(
  site: URL | undefined,
  description: string,
): SchemaNode {
  const origin = originOf(site);
  const org = organizationSchema(site);
  return {
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    alternateName: ['Dith Yuki', 'DitherYuki'],
    applicationCategory: 'GraphicsApplication',
    applicationSubCategory: 'Dither and palette studio',
    operatingSystem: 'macOS, Windows',
    softwareVersion: SITE_VERSION,
    description,
    keywords: DITHERING_KEYWORDS,
    isAccessibleForFree: false,
    featureList: [
      'Exact CPU error diffusion and approximate GPU dither families',
      'Ordered patterns, blue noise, halftones, and custom threshold maps',
      'Color Lab: Oklab tools, ramps, harmonies, and palette import',
      'Non-destructive layers with blend modes and multi-document tabs',
      'Gamedev workspace for seamless tiles and sprite cells',
      'Export PNG, PNG8, JPEG, WebP, BMP, TIFF, SVG, plus CMYK TIFF and batch export',
      'Soft proof with user-imported ICC profiles',
      'Crash recovery and native file previews in Finder and Explorer',
    ],
    offers: {
      '@type': 'Offer',
      category: 'One-time purchase',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'EUR',
      seller: org,
    },
    author: org,
    creator: org,
    publisher: org,
    url: origin.href,
    image: new URL(SOCIAL_CARD_PATH, origin).href,
    screenshot: new URL(SOCIAL_CARD_PATH, origin).href,
  };
}
