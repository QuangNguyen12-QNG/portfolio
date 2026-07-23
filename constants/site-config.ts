/**
 * Central, framework-agnostic site configuration.
 * Values here are language-neutral (URLs, emails, handles).
 * Human-readable copy lives in `lib/i18n/dictionaries.ts`.
 */
export const siteConfig = {
  name: 'Nguyen Van Quang',
  /** Short handle used in titles / footer. */
  shortName: 'Quang Nguyen',
  /** Canonical site URL — override with NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  /** Path to the downloadable CV (served from /public). */
  cvPath: '/cv.pdf',
  contact: {
    email: 'quangnguyen12032004@gmail.com',
    phone: '+84934733161',
    phoneDisplay: '0934 733 161',
    location: 'Bình Chánh, TP. Hồ Chí Minh',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/quang-nguyen-1b6066355/',
    // TODO: confirm GitHub profile URL with the owner.
    github: 'https://github.com/',
    email: 'mailto:quangnguyen12032004@gmail.com',
  },
} as const;

export type SiteConfig = typeof siteConfig;
