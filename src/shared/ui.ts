export const UiSize = {
  Small: 'small',
  Medium: 'medium',
  Large: 'large',
} as const;
export type UiSize = (typeof UiSize)[keyof typeof UiSize];
