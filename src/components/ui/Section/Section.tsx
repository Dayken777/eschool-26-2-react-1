import s from './Section.module.css';
import type { ComponentPropsWithoutRef } from 'react';

export type SectionProps = ComponentPropsWithoutRef<'section'>;

export default function Section({ children, className, ...props }: SectionProps) {
  return (
    <section
      className={[s.section, className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </section>
  );
}
