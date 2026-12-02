import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors, space, typeFor } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { FanoosMascot } from './FanoosMascot';

/**
 * Mascot plus the name in the current language: "فانوس" in Arabic, "fanoos" in English.
 * Narrow phones show the mascot alone so the header buttons keep their full size.
 */
export function Logo() {
  const { language, t, scale } = useLanguage();
  const face = typeFor(language, scale);
  const { width } = useWindowDimensions();
  const compact = width < 480;
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel={t('brand.name')}>
      <FanoosMascot size={(compact ? 34 : 40) * scale} glow={false} />
      {compact ? null : <Text style={[face.hero, styles.word]}>{t('brand.name')}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  word: { color: colors.primary },
});
