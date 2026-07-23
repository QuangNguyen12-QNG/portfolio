'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InputField, TextAreaField } from '@/components/ui/text-field';
import { sendContactMessage } from '@/services/contact-service';
import { useLanguage } from '@/hooks/use-language';
import type { ContactFormValues } from '@/types';
import { createContactSchema } from './contact-schema';

type Status = 'idle' | 'submitting' | 'success' | 'error';

/** Contact form: validation (zod), loading state, and a success animation. */
export function ContactForm() {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<Status>('idle');

  // Rebuild the schema when language changes so messages stay localized.
  const schema = useMemo(() => createContactSchema(t), [t]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus('submitting');
    const result = await sendContactMessage(values);
    if (result.ok) {
      setStatus('success');
      reset();
      window.setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4"
      key={language}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          label={t('contact.form.name')}
          placeholder={t('contact.form.namePlaceholder')}
          error={errors.name?.message}
          {...register('name')}
        />
        <InputField
          type="email"
          label={t('contact.form.email')}
          placeholder={t('contact.form.emailPlaceholder')}
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <InputField
        label={t('contact.form.subject')}
        placeholder={t('contact.form.subjectPlaceholder')}
        error={errors.subject?.message}
        {...register('subject')}
      />

      <TextAreaField
        label={t('contact.form.message')}
        placeholder={t('contact.form.messagePlaceholder')}
        rows={5}
        error={errors.message?.message}
        {...register('message')}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t('contact.form.sending')}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {t('contact.form.submit')}
            </>
          )}
        </Button>

        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.p
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-green-400"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <CheckCircle2 className="h-5 w-5" />
              </motion.span>
              {t('contact.form.success')}
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm font-medium text-red-400"
            >
              {t('contact.form.error')}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
