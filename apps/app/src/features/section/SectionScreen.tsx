import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { colors, radius, sectionPalette, space, touch, type } from '@kidoo/ui';
import { SectionIcon } from '../../components/SectionIcon';
import { loadSections } from '../../data/sections';

function goHome() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

export function SectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const section = loadSections().find((s) => s.id === id);
  const palette = section ? sectionPalette[section.color] : null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        {section && palette ? (
          <View style={[styles.hero, { backgroundColor: palette.fill }]}>
            <View style={styles.iconBubble}>
              <SectionIcon kind={section.kind} size={56} />
            </View>
            <Text style={styles.title} accessibilityRole="header">
              {section.title.en}
            </Text>
            <Text style={styles.note}>Lessons are on their way!</Text>
          </View>
        ) : (
          <Text style={styles.title}>We couldn&apos;t find that section.</Text>
        )}

        <Pressable
          onPress={goHome}
          accessibilityRole="button"
          accessibilityLabel="Back to home"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Back home</Text>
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
    maxWidth: 640,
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
  title: { ...type.hero, color: colors.ink, textAlign: 'center' },
  note: { ...type.body, color: colors.ink, textAlign: 'center' },
  button: {
    minHeight: touch.min,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    borderBottomWidth: 5,
    borderBottomColor: colors.primaryPressed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  buttonPressed: { borderBottomWidth: 1, marginTop: 4 },
  buttonText: { ...type.title, color: colors.onPrimary },
});
