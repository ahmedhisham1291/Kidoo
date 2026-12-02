import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { colors, focus, radius, space, touch, typeFor } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { noFocusOutline } from '../styles/noFocusOutline';

/** Shows the current age group; opens the age picker so a parent can change it. */
export function AgeChip({ label, hint }: { readonly label: string; readonly hint: string }) {
  const { scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={() => router.push('/welcome')}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={`${hint}: ${label}`}
      hitSlop={8}
      style={({ pressed }) => [
        styles.chip,
        noFocusOutline,
        { minHeight: (touch.min - 16) * scale },
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[typeFor('en', scale).label, styles.text]}>{label.replace('-', '–')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    justifyContent: 'center',
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.shadow,
  },
  focused: { borderColor: focus.color, borderWidth: focus.width },
  pressed: { opacity: 0.7 },
  text: { color: colors.ink },
});
