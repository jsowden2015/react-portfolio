/**
 * Per-page document title and meta description.
 */

import { PAGE_KEYS } from './app';

const SITE_NAME = 'Justin Sowden';

export const PAGE_META = {
  [PAGE_KEYS.PORTFOLIO]: {
    title: `${SITE_NAME} — Frontend Developer | Portfolio`,
    description:
      'Justin Sowden — Frontend Developer. Angular and Spring Boot in production; React for ' +
      'personal projects. Based in Mountain View, CA.'
  },
  [PAGE_KEYS.ABOUT]: {
    title: `About | ${SITE_NAME}`,
    description:
      'Angular-first frontend developer with 5+ years shipping enterprise B2B SPAs and Spring Boot ' +
      'APIs. Experience, skills, and background — Mountain View, CA.'
  },
  [PAGE_KEYS.CONTACT]: {
    title: `Contact | ${SITE_NAME}`,
    description:
      'Get in touch with Justin Sowden for remote frontend roles and selected freelance. ' +
      'LinkedIn is the best way to reach me.'
  },
  [PAGE_KEYS.PRIVACY]: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'How justinsowden.com handles analytics, local preferences, and personal information.'
  },
  [PAGE_KEYS.NOT_FOUND]: {
    title: `Page not found | ${SITE_NAME}`,
    description: 'The page you requested could not be found on Justin Sowden\'s portfolio.'
  }
};

export const DEFAULT_META = PAGE_META[PAGE_KEYS.PORTFOLIO];
