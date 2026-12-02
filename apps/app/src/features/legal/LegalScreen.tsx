import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { LanguageSwitch } from '../../components/LanguageSwitch';
import { useLanguage } from '../../i18n/LanguageProvider';
import { goBackOrHome } from '../../navigation';
import { LEGAL, type LegalPageId } from './content';

/** Privacy policy or terms. Public pages on the website (the app stores link to them). */
export function LegalScreen({ page }: { readonly page: LegalPageId }) {
  const { language, t, type } = useLanguage();
  const content = LEGAL[page][language];
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[type.hero, styles.ink, styles.title]} accessibilityRole="header">
              {content.title}
            </Text>
            <LanguageSwitch />
          </View>
          {content.sections.map((section) => (
            <View key={section.heading} style={styles.section}>
              <Text style={[type.title, styles.ink]} accessibilityRole="header">
                {section.heading}
              </Text>
              {section.body.map((paragraph) => (
                <Text
                  key={paragraph.slice(0, 32)}
                  style={[type.body, styles.ink, styles.paragraph]}
                >
                  {paragraph}
                </Text>
              ))}
            </View>
          ))}
          <BigButton label={t('common.back')} onPress={goBackOrHome} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', padding: space.xl },
  content: { width: '100%', maxWidth: 760, gap: space.lg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  title: { flexShrink: 1 },
  section: { gap: space.sm },
  ink: { color: colors.ink },
  paragraph: { lineHeight: 28 },
});
