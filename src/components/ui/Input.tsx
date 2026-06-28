import { cn } from '@shared';
import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  labelFor?: string;
  label?: string;
}

export function Input({
  type = 'text',
  labelFor,
  label,
  className,
  ...props
}: Props) {
  return (
    <div className="flex flex-col gap-5">
      {label && (
        <label htmlFor={labelFor} className="text-17 text-gray-300">
          {label}
        </label>
      )}

      <input
        id={labelFor}
        type={type}
        className={cn(
          'p-20 border border-gray-400 border-solid rounded-10 focus-visible:outline-orange placeholder:text-17 placeholder:text-gray-300',
          className,
        )}
        {...props}
      />
    </div>
  );
}
