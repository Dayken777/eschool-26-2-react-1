import s from './Container.module.css';
import type { ComponentPropsWithoutRef } from 'react';

export type ContainerProps = ComponentPropsWithoutRef<'div'>;

export default function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={[s.container, className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
