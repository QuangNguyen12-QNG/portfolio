import type { LucideIcon } from 'lucide-react';

/** Supported UI languages. */
export type Language = 'vi' | 'en';

/** A single navigation entry. `id` maps to a section element id on the page. */
export interface NavItem {
  id: string;
  labelKey: string;
}

/** Grouped skill set rendered as a card in the Skills section. */
export interface SkillGroup {
  id: string;
  /** i18n key for the group title. */
  titleKey: string;
  icon: LucideIcon;
  items: string[];
  /** Marks content the CV owner should still verify/adjust. */
  needsConfirmation?: boolean;
}

/** A capability card in the "What I Do" section. */
export interface Service {
  id: string;
  icon: LucideIcon;
  titleKey: string;
  descriptionKey: string;
}

/** A single quick-stat shown in the highlights strip. */
export interface Stat {
  id: string;
  value: string;
  labelKey: string;
}

/** A project / work experience entry. Localized text is resolved via i18n keys. */
export interface Project {
  id: string;
  /** i18n key for the project title. */
  titleKey: string;
  /** i18n key for the role label. */
  roleKey: string;
  period: string;
  /** i18n key for the description paragraph. */
  descriptionKey: string;
  /** i18n keys for detailed highlight bullets (elaborated from role + tech). */
  highlightKeys: string[];
  tech: string[];
  /** Optional external links. TODO: replace `#` placeholders with real URLs. */
  links: {
    github?: string;
    demo?: string;
  };
  /** Marks content the CV owner should still verify/complete. */
  needsConfirmation?: boolean;
}

/** An education timeline entry. */
export interface EducationItem {
  id: string;
  schoolKey: string;
  degreeKey: string;
  period: string;
  detailKey: string;
  /** Relevant coursework labels (i18n keys). Owner should verify/adjust. */
  courseworkKeys?: string[];
}

/** A social / contact link shown in the footer and contact section. */
export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Payload submitted by the contact form. */
export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
