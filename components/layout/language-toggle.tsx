'use client';

import { useLanguage } from '@/hooks/use-language';

/** Compact VI / EN switch. */
export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      aria-label={t('control.toggleLanguage')}
      onClick={toggleLanguage}
      className="inline-flex h-9 items-center gap-1 rounded-full border border-border px-3 text-xs font-semibold transition-colors hover:bg-card"
    >
      <span className={language === 'vi' ? 'text-primary' : 'text-muted-foreground'}>
        VI
      </span>
      <span className="text-muted-foreground/50">/</span>
      <span className={language === 'en' ? 'text-primary' : 'text-muted-foreground'}>
        EN
      </span>
    </button>
  );
}
