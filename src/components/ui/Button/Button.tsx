import type { ComponentPropsWithoutRef } from 'react';
import s from './Button.module.css';

export type ButtonProps = ComponentPropsWithoutRef<'button'>;

export default function Button({ children, className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={[s.button, className].filter(Boolean).join(' ')}
    >
      {children}
    </button>
  );
}
