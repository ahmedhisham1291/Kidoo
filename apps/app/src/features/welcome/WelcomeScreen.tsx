import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { AGE_GROUPS, type AgeGroup } from '@fanoos/core';
import type { MessageKey } from '@fanoos/i18n';
import { colors, focus, radius, sectionPalette, space, touch } from '@fanoos/ui';
import { LegalLinks } from '../../components/LegalLinks';
import { LanguageSwitch } from '../../components/LanguageSwitch';
import { useProfile } from '../../data/ProfileProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { noFocusOutline } from '../../styles/noFocusOutline';

const CARD_COLOR = { '3-5': 'sun', '6-7': 'sky', '8-9': 'mint' } as const;
const AGE_DIGITS = { ar: { '3-5': '٣–٥', '6-7': '٦–٧', '8-9': '٨–٩' } } as const;

function AgeCard({
  group,
  selected,
  onPress,
}: {
  group: AgeGroup;
  selected: boolean;
  onPress: () => void;
}) {
  const { language, t, type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  const palette = sectionPalette[CARD_COLOR[group]];
  const digits = language === 'ar' ? AGE_DIGITS.ar[group] : group.replace('-', '–');
  const name = t(`age.${group}.name` as MessageKey);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      hasTVPreferredFocus={group === '3-5'}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${name}, ${digits} ${t('welcome.years')}`}
      style={({ pressed }) => [
        styles.card,
        noFocusOutline,
        {
          backgroundColor: palette.fill,
          borderColor: selected || focused ? (focused ? focus.color : colors.ink) : 'transparent',
          minHeight: touch.min * 1.6 * scale,
          transform: [{ scale: focused ? 1.03 : pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={[styles.badge, { width: 76 * scale, height: 76 * scale }]}>
        <Text style={[type.title, styles.ink]}>{digits}</Text>
        <Text style={[type.label, styles.ink]}>{t('welcome.years')}</Text>
      </View>
      <View style={styles.cardText}>
        <Text style={[type.tile, styles.ink]}>{name}</Text>
        <Text style={[type.body, styles.ink]}>{t(`age.${group}.about` as MessageKey)}</Text>
      </View>
    </Pressable>
  );
}

/** First run (and "change age"): a parent picks the child's age group; nothing else is asked. */
export function WelcomeScreen() {
  const { t, type } = useLanguage();
  const { ageGroup, setAgeGroup } = useProfile();

  const choose = (group: AgeGroup) => {
    setAgeGroup(group);
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[type.hero, styles.brand]}>fanoos</Text>
            <LanguageSwitch />
          </View>
          <View style={styles.intro}>
            <Text style={[type.label, styles.muted]}>{t('welcome.step')}</Text>
            <Text style={[type.hero, styles.ink]} accessibilityRole="header">
              {t('welcome.title')}
            </Text>
            <Text style={[type.body, styles.muted]}>{t('welcome.subtitle')}</Text>
          </View>
          {AGE_GROUPS.map((group) => (
            <AgeCard
              key={group}
              group={group}
              selected={ageGroup === group}
              onPress={() => choose(group)}
            />
          ))}
          <LegalLinks />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', padding: space.xl },
  content: { width: '100%', maxWidth: 640, gap: space.lg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { color: colors.primary, fontFamily: 'Baloo2_800ExtraBold' },
  intro: { gap: space.sm, marginBottom: space.sm },
  ink: { color: colors.ink },
  muted: { color: colors.inkSoft },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
    padding: space.lg,
    borderRadius: radius.lg,
    borderWidth: focus.width,
  },
  badge: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { flex: 1, gap: space.xs },
});
