import type { ComponentPropsWithoutRef } from 'react';
import s from './Badge.module.css';

export type BadgeProps = ComponentPropsWithoutRef<'span'>;

export default function Badge({ children, className, ...props }: BadgeProps) {
  return (
    <span {...props} className={[s.badge, className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
