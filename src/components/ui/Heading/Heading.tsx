import s from './Heading.module.css';
import type { ComponentPropsWithoutRef } from 'react';

export type HeadingProps = ComponentPropsWithoutRef<'h2'> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};

export default function Heading({ as: Tag = 'h2', children, className, ...props }: HeadingProps) {
  return (
    <Tag
      {...props}
      className={[s.heading, className].filter(Boolean).join(' ')}
    >
      {children}
    </Tag>
  );
}
