import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import s from './Checkbox.module.css';

export type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
  label: ReactNode;
};

export default function Checkbox({ label, className, disabled, ...props }: CheckboxProps) {
  return (
    <label className={[s.checkbox, className].filter(Boolean).join(' ')}>
      <input
        {...props}
        className={s.input}
        type="checkbox"
        disabled={disabled}
      />
      <span>{label}</span>
    </label>
  );
}
