import { cn, UiSize } from '@shared';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: UiSize;
  isPlain?: boolean;
}

export function Button({
  children,
  className,
  size,
  isPlain,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'bg-orange rounded-28 text-white shadow-custom cursor-pointer transition-all hover:opacity-95 active:scale-95 active:opacity-90',
        {
          'py-16 w-248 uppercase': size === UiSize.Large,
          'bg-transparent shadow-none text-orange active:scale-100 hover:opacity-75':
            isPlain,
        },
        className,
      )}
    >
      {children}
    </button>
  );
}
