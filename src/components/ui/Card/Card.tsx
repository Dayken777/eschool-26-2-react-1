import type { CSSProperties, ReactNode } from 'react';
import s from './Card.module.css';
import type { LucideIcon } from 'lucide-react';

export interface CardProps {
  title: string;
  description: string;
  backgroundColor?: string;
  icon?: LucideIcon;
  children?: ReactNode;
  className?: string;
}

export default function Card({
  title,
  description,
  backgroundColor = 'var(--color-background-deep)',
  children,
  icon: Icon,
  className,
}: CardProps) {
  const style = {
    '--card-background': backgroundColor,
  } as CSSProperties;

  return (
    <article
      className={[s.card, className].filter(Boolean).join(' ')}
      style={style}
    >
      {Icon && (
        <Icon
          className={s.icon}
          size={48}
          strokeWidth={1.5}
        />
      )}

      <h3 className={s.title}>{title}</h3>
      <p className={s.description}>{description}</p>

      <div className={s.footer}>{children}</div>
    </article>
  );
}
