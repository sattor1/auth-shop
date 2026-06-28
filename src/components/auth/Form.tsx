import type { FormHTMLAttributes } from 'react';
import type { FormFieldItem } from './AuthFormFields';
import { Input, Button } from '@ui';
import { cn, UiSize } from '@shared';

interface Props extends FormHTMLAttributes<HTMLFormElement> {
  fields: FormFieldItem[];
  submitLabel: string;
}

export function Form({
  fields,
  submitLabel,
  className,
  onSubmit,
  ...props
}: Props) {
  return (
    <form
      className={cn('flex flex-col justify-center', className)}
      {...props}
      onSubmit={onSubmit}
    >
      <div className="flex flex-col gap-29 mb-74">
        {fields.map((field) => (
          <Input key={field.labelFor} {...field} />
        ))}
      </div>

      <Button className="mx-auto" size={UiSize.Large} type="submit">
        {submitLabel}
      </Button>
    </form>
  );
}
