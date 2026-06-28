import { cn } from '@shared';
import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export function Title({ children, className }: Props) {
  return (
    <h1 className={cn('text-36 leading-[120%] font-semibold', className)}>
      {children}
    </h1>
  );
}
