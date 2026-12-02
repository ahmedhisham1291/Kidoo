import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors, focus, radius, space, touch } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { decorative } from '../styles/decorative';
import { noFocusOutline } from '../styles/noFocusOutline';

/** Opens the parent area (behind the adult check). Shows a small lock so children know it's not for them. */
export function ParentsButton() {
  const { t, type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={() => router.push('/parents')}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={t('parents.button')}
      hitSlop={8}
      style={({ pressed }) => [
        styles.pill,
        noFocusOutline,
        { minHeight: (touch.min - 16) * scale },
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Svg width={18 * scale} height={18 * scale} viewBox="0 0 24 24" {...decorative}>
        <Rect x="4" y="10" width="16" height="11" rx="3" fill={colors.inkSoft} />
        <Path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={colors.inkSoft} strokeWidth="2.5" fill="none" />
      </Svg>
      <Text style={[type.label, styles.text]}>{t('parents.button')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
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
