import { z } from 'zod';

/**
 * Build the contact form schema with localized error messages.
 * @param t Translator from the active language.
 */
export function createContactSchema(t: (key: string) => string) {
  return z.object({
    name: z.string().min(2, t('contact.validation.nameMin')),
    email: z.string().email(t('contact.validation.emailInvalid')),
    subject: z.string().min(2, t('contact.validation.subjectMin')),
    message: z.string().min(10, t('contact.validation.messageMin')),
  });
}

export type ContactSchema = ReturnType<typeof createContactSchema>;
