export type ButtonVariant = 'full' | 'outline';
export type ButtonType = HTMLButtonElement['type'];

export const VARIANT_CLASS_NAMES = {
  full: 'button--full',
  outline: 'button--outline',
} as const satisfies Record<ButtonVariant, string>;
