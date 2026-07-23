'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Particles } from '@/components/effects/particles';
import { siteConfig } from '@/constants/site-config';
import { useLanguage } from '@/hooks/use-language';

/** Landing hero with intro copy, primary CTAs, and a monogram avatar. */
export function HeroSection() {
  const { t } = useLanguage();

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <Particles />

      <div className="container relative z-10 grid items-center gap-12 py-20 md:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start gap-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            {t('hero.available')}
          </span>

          <div className="space-y-3">
            <p className="text-lg text-muted-foreground">{t('hero.greeting')}</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {t('hero.name')}
            </h1>
            <p className="bg-gradient-to-r from-primary to-accent bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
              {t('hero.role')}
            </p>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            {t('hero.tagline')}
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {siteConfig.contact.location}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => scrollTo('projects')}>
              <FolderGit2 className="h-4 w-4" />
              {t('hero.ctaProjects')}
            </Button>
            <a
              href={siteConfig.cvPath}
              download
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-8 text-base font-medium transition-colors hover:border-primary/50 hover:bg-card"
            >
              <Download className="h-4 w-4" />
              {t('hero.ctaCv')}
            </a>
          </div>
        </motion.div>

        {/* Portrait photo. Drop the image at public/profile.jpg. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto hidden md:block"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/40 via-accent/30 to-transparent blur-2xl" />
            <div className="relative h-72 w-60 overflow-hidden rounded-[2rem] border border-border bg-card/70 backdrop-blur-sm lg:h-80 lg:w-64">
              <Image
                src="/profile.jpg"
                alt={t('hero.name')}
                fill
                priority
                sizes="(max-width: 768px) 0px, 256px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label={t('hero.scroll')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground sm:flex"
      >
        {t('hero.scroll')}
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.button>
    </section>
  );
}
