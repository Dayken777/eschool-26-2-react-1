import s from './Input.module.css';
import type { ComponentPropsWithoutRef, Ref } from 'react';

export type InputProps = ComponentPropsWithoutRef<'input'> & {
  label?: string;
  ref?: Ref<HTMLInputElement>;
};

export default function Input({ label, className, type = 'text', ref, ...props }: InputProps) {
  return (
    <div className={s.wrapper}>
      <label className={s.field}>
        {label && <span className={s.label}>{label}</span>}
        <input
          {...props}
          ref={ref}
          type={type}
          className={[s.input, className].filter(Boolean).join(' ')}
        />
      </label>
    </div>
  );
}
