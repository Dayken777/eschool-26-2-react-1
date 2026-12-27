import s from './Textarea.module.css';
import type { ComponentPropsWithoutRef } from 'react';

export type TextareaProps = ComponentPropsWithoutRef<'textarea'> & {
  label?: string;
};

export default function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <label className={s.field}>
      {label && <span className={s.label}>{label}</span>}
      <textarea
        {...props}
        className={[s.textarea, className].filter(Boolean).join(' ')}
      />
    </label>
  );
}
