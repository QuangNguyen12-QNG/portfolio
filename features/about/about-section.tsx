'use client';

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Target, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Card } from '@/components/ui/card';
import { siteConfig } from '@/constants/site-config';
import { stats } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';

/** "About me" — short professional bio plus a quick-facts grid. */
export function AboutSection() {
  const { t } = useLanguage();

  const facts = [
    { icon: MapPin, label: t('about.factLocation'), value: siteConfig.contact.location },
    { icon: GraduationCap, label: t('about.factEducation'), value: 'HCMUE' },
    { icon: Target, label: t('about.factFocus'), value: t('about.factFocusValue') },
    {
      icon: CheckCircle2,
      label: t('about.factStatus'),
      value: t('about.factStatusValue'),
    },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading title={t('about.title')} subtitle={t('about.subtitle')} />

        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4 text-base leading-relaxed text-muted-foreground"
          >
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <Card key={label} className="p-5">
                <Icon className="mb-3 h-6 w-6 text-primary" />
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 font-semibold">{value}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick-stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card/50 p-6 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="text-center">
              <p className="bg-gradient-to-r from-primary to-accent bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {t(stat.labelKey)}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
