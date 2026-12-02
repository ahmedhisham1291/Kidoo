import type { ViewStyle } from 'react-native';

/**
 * Browsers draw their own focus ring on top of ours. React Native's types have no 'none' outline
 * (it is web-only), so this one style is cast; it is applied only where we draw a visible ring.
 */
export const noFocusOutline = { outlineStyle: 'none' } as unknown as ViewStyle;
