'use client';

import { motion } from 'framer-motion';
import { Calendar, Check, ExternalLink, Github, Info } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';

/** Projects grid. Each card shows role, period, description, tech, and links. */
export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const hasGithub = project.links.github && project.links.github !== '#';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="flex h-full flex-col">
                  <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.period}
                  </div>

                  <h3 className="text-lg font-semibold leading-snug">
                    {t(project.titleKey)}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-primary">
                    {t('projects.roleLabel')}: {t(project.roleKey)}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t(project.descriptionKey)}
                  </p>

                  {/* Detailed highlight bullets */}
                  <ul className="mt-4 flex-1 space-y-2">
                    {project.highlightKeys.map((key) => (
                      <li
                        key={key}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{t(key)}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech}>
                        <Badge>{tech}</Badge>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center gap-4 border-t border-border pt-4">
                    {hasGithub ? (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        <Github className="h-4 w-4" />
                        {t('projects.viewCode')}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/70">
                        <Info className="h-3.5 w-3.5" />
                        {t('projects.confirmNote')}
                      </span>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        <ExternalLink className="h-4 w-4" />
                        {t('projects.viewDemo')}
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
