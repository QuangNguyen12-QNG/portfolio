'use client';

import { ArrowUp } from 'lucide-react';
import { socialLinks } from '@/constants/resume-data';
import { siteConfig } from '@/constants/site-config';
import { useLanguage } from '@/hooks/use-language';

/** Site footer: social links, copyright, and a back-to-top control. */
export function Footer() {
  const { t } = useLanguage();
  const year = 2026; // Static build year; update as needed.

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-lg font-bold">
            {siteConfig.name}
            <span className="text-primary">.</span>
          </span>
          <span className="text-sm text-muted-foreground">
            {t('footer.tagline')}
          </span>
        </div>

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

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          {t('footer.backToTop')}
        </button>

        <div className="flex flex-col items-center gap-1 text-center text-xs text-muted-foreground">
          <p>
            &copy; {year} {siteConfig.name}. {t('footer.rights')}
          </p>
          <p>{t('footer.builtWith')}</p>
        </div>
      </div>
    </footer>
  );
}
