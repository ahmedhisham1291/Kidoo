import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { colors, focus, radius, space, touch } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { noFocusOutline } from '../styles/noFocusOutline';

function LinkButton({ label, href }: { label: string; href: '/privacy' | '/terms' }) {
  const { type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={() => router.push(href)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="link"
      style={[
        styles.link,
        noFocusOutline,
        { minHeight: touch.min * scale },
        focused && styles.focused,
      ]}
    >
      <Text style={[type.label, styles.text]}>{label}</Text>
    </Pressable>
  );
}

/** Privacy policy and terms, for parents (shown on parent-facing screens only). */
export function LegalLinks() {
  const { t } = useLanguage();
  return (
    <View style={styles.row}>
      <LinkButton label={t('legal.privacy')} href="/privacy" />
      <LinkButton label={t('legal.terms')} href="/terms" />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: space.md, flexWrap: 'wrap' },
  link: {
    justifyContent: 'center',
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
    borderWidth: focus.width,
    borderColor: 'transparent',
  },
  focused: { borderColor: focus.color },
  text: { color: colors.inkSoft, textDecorationLine: 'underline' },
});
