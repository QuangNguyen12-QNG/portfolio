'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { educationItems } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';

/** Education timeline. */
export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading
          title={t('education.title')}
          subtitle={t('education.subtitle')}
        />

        <div className="mx-auto max-w-2xl">
          {educationItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex gap-5 pb-8 last:pb-0"
            >
              {/* Timeline marker + connector */}
              <div className="flex flex-col items-center">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </span>
                {index < educationItems.length - 1 && (
                  <span className="mt-2 w-px flex-1 bg-border" />
                )}
              </div>

              <div className="flex-1 rounded-2xl border border-border bg-card/60 p-6">
                <span className="text-xs font-medium uppercase tracking-wide text-primary">
                  {item.period}
                </span>
                <h3 className="mt-1 text-lg font-semibold">
                  {t(item.schoolKey)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(item.degreeKey)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(item.detailKey)}
                </p>

                {item.courseworkKeys && item.courseworkKeys.length > 0 && (
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {t('education.courseworkLabel')}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {item.courseworkKeys.map((key) => (
                        <li key={key}>
                          <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                            {t(key)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
