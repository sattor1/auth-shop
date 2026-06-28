import type { InputHTMLAttributes } from 'react';

export interface FormFieldItem extends InputHTMLAttributes<HTMLInputElement> {
  labelFor: string;
  label: string;
}

export const LOGIN_FORM_FIELDS: FormFieldItem[] = [
  {
    label: 'Ваш Email',
    labelFor: 'email',
    placeholder: 'Email',
    required: true,
  },
  {
    label: 'Ваш Пароль',
    labelFor: 'password',
    placeholder: 'Пароль',
    required: true,
  },
];

export const REGISTRY_FORM_FIELDS: FormFieldItem[] = [];
