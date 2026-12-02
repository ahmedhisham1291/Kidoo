import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { otherLanguage } from '@fanoos/i18n';
import { colors, focus, radius, space, touch, typeFor } from '@fanoos/ui';
import { decorative } from '../styles/decorative';
import { useLanguage } from '../i18n/LanguageProvider';
import { noFocusOutline } from '../styles/noFocusOutline';

/** One tap switches the whole app between Arabic and English. The label is in the target language. */
export function LanguageSwitch() {
  const { language, t, toggleLanguage, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  const labelType = typeFor(otherLanguage(language), scale).label;
  return (
    <Pressable
      onPress={toggleLanguage}
      accessibilityRole="button"
      accessibilityLabel={t('a11y.switchLanguage')}
      hitSlop={8}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.pill,
        noFocusOutline,
        { minHeight: (touch.min - 16) * scale },
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Svg width={20 * scale} height={20 * scale} viewBox="0 0 24 24" {...decorative}>
        <Circle cx="12" cy="12" r="9" stroke={colors.primary} strokeWidth={2} fill="none" />
        <Path
          d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
          stroke={colors.primary}
          strokeWidth={2}
          fill="none"
        />
      </Svg>
      <Text style={[labelType, styles.label]}>{t('language.switch')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.shadow,
  },
  focused: { borderColor: focus.color, borderWidth: focus.width },
  pressed: { opacity: 0.7 },
  label: { color: colors.primary },
});
