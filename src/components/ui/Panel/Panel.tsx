import type { ComponentPropsWithoutRef } from 'react';
import s from './Panel.module.css';

type PanelProps = ComponentPropsWithoutRef<'div'>;

export default function Panel({ children, className, ...props }: PanelProps) {
  return (
    <div {...props} className={[s.panel, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
