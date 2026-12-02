import { Pressable, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { otherLanguage } from '@kidoo/i18n';
import { colors, radius, space, touch, typeFor } from '@kidoo/ui';
import { useLanguage } from '../i18n/LanguageProvider';

/** One tap switches the whole app between Arabic and English. The label is in the target language. */
export function LanguageSwitch() {
  const { language, t, toggleLanguage } = useLanguage();
  const labelType = typeFor(otherLanguage(language)).label;
  return (
    <Pressable
      onPress={toggleLanguage}
      accessibilityRole="button"
      accessibilityLabel={t('a11y.switchLanguage')}
      hitSlop={8}
      style={({ pressed }) => [styles.pill, pressed && styles.pressed]}
    >
      <Svg width={20} height={20} viewBox="0 0 24 24" accessibilityElementsHidden>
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
    minHeight: touch.min - 16,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.shadow,
  },
  pressed: { opacity: 0.7 },
  label: { color: colors.primary },
});
