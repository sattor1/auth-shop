import type { InputHTMLAttributes } from 'react';

export interface FormFieldItem extends InputHTMLAttributes<HTMLInputElement> {
  labelFor: string;
  label: string;
}

export const LOGIN_FORM_FIELDS: FormFieldItem[] = [
  {
    label: 'Ваш Email',
    labelFor: 'email',
    name: 'email',
    placeholder: 'Email',
    required: true,
  },
  {
    label: 'Ваш Пароль',
    labelFor: 'password',
    name: 'password',
    placeholder: 'Пароль',
    required: true,
  },
];

export const REGISTRY_FORM_FIELDS: FormFieldItem[] = [
  ...LOGIN_FORM_FIELDS,
  {
    label: 'Вашe Имя',
    labelFor: 'name',
    name: 'name',
    placeholder: 'Имя',
    required: false,
  },
];
