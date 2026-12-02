/** Props for a decorative picture: screen readers skip it (iOS and Android names). */
export const decorative = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;
