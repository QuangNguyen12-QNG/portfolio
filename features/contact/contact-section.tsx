'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/constants/site-config';
import { socialLinks } from '@/constants/resume-data';
import { useLanguage } from '@/hooks/use-language';
import { ContactForm } from './contact-form';

/** Contact section: intro + direct channels on the left, form on the right. */
export function ContactSection() {
  const { t } = useLanguage();

  const channels = [
    {
      icon: Mail,
      label: t('contact.info.email'),
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: Phone,
      label: t('contact.info.phone'),
      value: siteConfig.contact.phoneDisplay,
      href: `tel:${siteConfig.contact.phone}`,
    },
    {
      icon: MapPin,
      label: t('contact.info.location'),
      value: siteConfig.contact.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className="container">
        <SectionHeading
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <p className="text-base leading-relaxed text-muted-foreground">
              {t('contact.intro')}
            </p>

            <ul className="space-y-4">
              {channels.map(({ icon: Icon, label, value, href }) => {
                const content = (
                  <span className="flex items-center gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {label}
                      </span>
                      <span className="font-medium">{value}</span>
                    </span>
                  </span>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className="transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>

            <ul className="flex items-center gap-3">
              {socialLinks.map(({ id, label, href, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-card/40 p-6 sm:p-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
