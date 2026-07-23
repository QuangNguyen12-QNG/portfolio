'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { services } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';

/** "What I Do" — capability cards derived from the CV's skills & experience. */
export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ id, icon: Icon, titleKey, descriptionKey }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="h-full">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-semibold">{t(titleKey)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(descriptionKey)}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
