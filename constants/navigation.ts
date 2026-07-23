import type { NavItem } from '@/types';

/**
 * Ordered navigation entries. Each `id` must match a `<section id="...">`
 * on the page so the active-section observer can highlight the current link.
 */
export const navItems: NavItem[] = [
  { id: 'hero', labelKey: 'nav.home' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'services', labelKey: 'nav.services' },
  { id: 'skills', labelKey: 'nav.skills' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'education', labelKey: 'nav.education' },
  { id: 'contact', labelKey: 'nav.contact' },
];
