import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const fieldClasses =
  'w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-50';

interface BaseProps {
  label: string;
  error?: string;
}

export type InputFieldProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement>;

/** Labelled text input with inline validation message. */
export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium">
          {label}
        </label>
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={cn(fieldClasses, error && 'border-red-500/70', className)}
          {...props}
        />
        {error && (
          <p id={`${fieldId}-error`} className="text-xs text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  },
);
InputField.displayName = 'InputField';

export type TextAreaFieldProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Labelled textarea with inline validation message. */
export const TextAreaField = forwardRef<
  HTMLTextAreaElement,
  TextAreaFieldProps
>(({ label, error, className, id, ...props }, ref) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        ref={ref}
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(fieldClasses, 'resize-none', error && 'border-red-500/70', className)}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
});
TextAreaField.displayName = 'TextAreaField';
