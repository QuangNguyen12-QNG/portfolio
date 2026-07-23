'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { skillGroups } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';

/** Skills grouped into cards. Soft-skill items resolve via i18n keys; */
/* hard-skill items are literal strings (t() returns the key unchanged). */
export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading title={t('skills.title')} subtitle={t('skills.subtitle')} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map(
            ({ id, titleKey, icon: Icon, items, needsConfirmation }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="h-full">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-4 font-semibold">{t(titleKey)}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li key={item}>
                      <Badge>{t(item)}</Badge>
                    </li>
                  ))}
                </ul>
                {needsConfirmation && (
                  <p className="mt-3 text-xs italic text-muted-foreground/70">
                    {t('skills.learningNote')}
                  </p>
                )}
              </Card>
            </motion.div>
          ),
          )}
        </div>
      </div>
    </section>
  );
}
