import {
  Code2,
  Database,
  Wrench,
  Users,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Server,
  TestTube2,
  Brain,
} from 'lucide-react';
import type {
  EducationItem,
  Project,
  Service,
  SkillGroup,
  SocialLink,
  Stat,
} from '@/types';
import { siteConfig } from './site-config';

/**
 * Language-neutral résumé data extracted from the CV.
 * All human-readable strings are referenced by i18n keys and resolved
 * from `lib/i18n/dictionaries.ts` at render time.
 *
 * Some entries elaborate on the CV (project highlights, "currently learning",
 * relevant coursework) to better fit recruiter expectations for a fresher.
 * Those are marked `needsConfirmation` and should be verified by the owner —
 * no achievements or metrics are invented.
 */

/** Quick-stats strip shown under About. */
export const stats: Stat[] = [
  { id: 'projects', value: '03', labelKey: 'stats.projects' },
  { id: 'tech', value: '10+', labelKey: 'stats.tech' },
  { id: 'grad', value: '2026', labelKey: 'stats.grad' },
  { id: 'focus', value: 'Backend', labelKey: 'stats.focus' },
];

/** "What I Do" capability cards (derived from CV skills & experience). */
export const services: Service[] = [
  {
    id: 'backend',
    icon: Server,
    titleKey: 'services.backend.title',
    descriptionKey: 'services.backend.description',
  },
  {
    id: 'database',
    icon: Database,
    titleKey: 'services.database.title',
    descriptionKey: 'services.database.description',
  },
  {
    id: 'api',
    icon: TestTube2,
    titleKey: 'services.api.title',
    descriptionKey: 'services.api.description',
  },
  {
    id: 'ai',
    icon: Brain,
    titleKey: 'services.ai.title',
    descriptionKey: 'services.ai.description',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    titleKey: 'skills.languages',
    icon: Code2,
    items: ['C++', 'C#', 'Python', 'JavaScript', 'HTML/CSS', 'PHP'],
  },
  {
    id: 'database',
    titleKey: 'skills.database',
    icon: Database,
    items: ['SQL Server', 'MongoDB'],
  },
  {
    id: 'tools',
    titleKey: 'skills.tools',
    icon: Wrench,
    items: ['Git / GitHub', 'Node.js', 'Express.js', 'Postman', 'Figma'],
  },
  {
    id: 'soft',
    titleKey: 'skills.soft',
    icon: Users,
    items: [
      'skills.soft.teamwork',
      'skills.soft.problemSolving',
      'skills.soft.timeManagement',
    ],
  },
  {
    id: 'learning',
    titleKey: 'skills.learning',
    icon: Sparkles,
    items: ['REST API', 'Docker', 'SQL Optimization', 'Clean Code'],
    // Elaborated for recruiters — owner should confirm/adjust these.
    needsConfirmation: true,
  },
];

export const projects: Project[] = [
  {
    id: 'inventory',
    titleKey: 'projects.inventory.title',
    roleKey: 'projects.inventory.role',
    period: '09/2024 - 01/2025',
    descriptionKey: 'projects.inventory.description',
    highlightKeys: [
      'projects.inventory.h1',
      'projects.inventory.h2',
      'projects.inventory.h3',
    ],
    tech: ['Node.js', 'Express.js', 'SQL Server', 'MongoDB', 'Postman'],
    // TODO: add real repo / demo links.
    links: { github: '#', demo: undefined },
    needsConfirmation: true,
  },
  {
    id: 'emotion',
    titleKey: 'projects.emotion.title',
    roleKey: 'projects.emotion.role',
    period: '2024 - 2025',
    descriptionKey: 'projects.emotion.description',
    highlightKeys: [
      'projects.emotion.h1',
      'projects.emotion.h2',
      'projects.emotion.h3',
    ],
    tech: ['Python', 'CNN', 'OpenCV', 'Data Preprocessing'],
    links: { github: '#', demo: undefined },
    needsConfirmation: true,
  },
  {
    id: 'exam',
    titleKey: 'projects.exam.title',
    roleKey: 'projects.exam.role',
    period: '02/2025 - 05/2025',
    descriptionKey: 'projects.exam.description',
    highlightKeys: [
      'projects.exam.h1',
      'projects.exam.h2',
      'projects.exam.h3',
    ],
    tech: ['Figma', 'UI/UX', 'Prototyping'],
    links: { github: '#', demo: undefined },
    needsConfirmation: true,
  },
];

export const educationItems: EducationItem[] = [
  {
    id: 'hcmue',
    schoolKey: 'education.hcmue.school',
    degreeKey: 'education.hcmue.degree',
    period: '2022 - 2026',
    detailKey: 'education.hcmue.detail',
    // Typical IT coursework — owner should verify/adjust to actual courses.
    courseworkKeys: [
      'education.course.dsa',
      'education.course.database',
      'education.course.web',
      'education.course.oop',
      'education.course.network',
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: siteConfig.social.github,
    icon: Github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: siteConfig.social.linkedin,
    icon: Linkedin,
  },
  {
    id: 'email',
    label: 'Email',
    href: siteConfig.social.email,
    icon: Mail,
  },
];
