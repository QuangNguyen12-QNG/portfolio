'use client';

import { useContext } from 'react';
import { LanguageContext } from '@/components/providers/language-provider';

/**
 * Access the active language and the `t()` translator.
 * Must be used within a <LanguageProvider>.
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
