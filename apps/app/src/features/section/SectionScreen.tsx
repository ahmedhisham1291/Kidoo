import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { localized } from '@kidoo/i18n';
import { colors, focus, radius, sectionPalette, space, touch } from '@kidoo/ui';
import { useLanguage } from '../../i18n/LanguageProvider';
import { SectionIcon } from '../../components/SectionIcon';
import { useSections } from '../../data/ContentProvider';
import { noFocusOutline } from '../../styles/noFocusOutline';

function goHome() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

export function SectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { language, t, type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  const section = useSections().find((s) => s.id === id);
  const palette = section ? sectionPalette[section.color] : null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        {section && palette ? (
          <View style={[styles.hero, { backgroundColor: palette.fill }]}>
            <View style={styles.iconBubble}>
              <SectionIcon kind={section.kind} size={56} />
            </View>
            <Text style={[type.hero, styles.title]} accessibilityRole="header">
              {localized(section.title, language)}
            </Text>
            <Text style={[type.body, styles.note]}>{t('section.comingSoon')}</Text>
          </View>
        ) : (
          <Text style={[type.hero, styles.title]}>{t('section.notFound')}</Text>
        )}

        <Pressable
          onPress={goHome}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          hasTVPreferredFocus
          accessibilityRole="button"
          accessibilityLabel={t('section.backHome')}
          style={({ pressed }) => [
            styles.button,
            noFocusOutline,
            { minHeight: touch.min * scale },
            focused && styles.buttonFocused,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[type.title, styles.buttonText]}>{t('section.backHome')}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    padding: space.xl,
    gap: space.xl,
    justifyContent: 'center',
  },
  hero: { borderRadius: radius.xl, padding: space.xxl, alignItems: 'center', gap: space.md },
  iconBubble: {
    width: 96,
    height: 96,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, textAlign: 'center' },
  note: { color: colors.ink, textAlign: 'center' },
  button: {
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    borderBottomWidth: 5,
    borderBottomColor: colors.primaryPressed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  buttonFocused: { borderWidth: focus.width, borderColor: colors.ink },
  buttonPressed: { borderBottomWidth: 1, marginTop: 4 },
  buttonText: { color: colors.onPrimary },
});
