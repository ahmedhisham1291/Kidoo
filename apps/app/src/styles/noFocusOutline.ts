import type { ViewStyle } from 'react-native';

/** Native apps draw no browser focus outline; the web version removes it (we draw our own ring). */
export const noFocusOutline: ViewStyle = {};
