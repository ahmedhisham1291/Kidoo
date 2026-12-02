import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AGE_GROUPS, DAILY_LIMITS, type AgeGroup, type DailyLimit } from '@fanoos/core';
import { LANGUAGES, type Language, type MessageKey } from '@fanoos/i18n';
import { colors, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { ChoiceChips } from '../../components/ChoiceChips';
import { LegalLinks } from '../../components/LegalLinks';
import { useProfile } from '../../data/ProfileProvider';
import { useScreenTime } from '../../data/ScreenTimeProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { goBackOrHome } from '../../navigation';
import { ParentGate } from './ParentGate';

const AGE_DIGITS: Record<Language, Record<AgeGroup, string>> = {
  ar: { '3-5': '٣–٥', '6-7': '٦–٧', '8-9': '٨–٩' },
  en: { '3-5': '3–5', '6-7': '6–7', '8-9': '8–9' },
};
const LANGUAGE_NAMES: Record<Language, string> = { ar: 'العربية', en: 'English' };

/** Parent settings behind the adult check: age group, language and daily screen time. */
export function ParentsScreen() {
  const { language, setLanguage, t, type } = useLanguage();
  const { ageGroup, setAgeGroup } = useProfile();
  const { limit, setLimit, usedSeconds } = useScreenTime();
  const [unlocked, setUnlocked] = useState(false);
  const minutes = t('parents.minutes');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          {!unlocked ? (
            <ParentGate onPass={() => setUnlocked(true)} />
          ) : (
            <>
              <Text style={[type.hero, styles.ink]} accessibilityRole="header">
                {t('parents.title')}
              </Text>
              <ChoiceChips<AgeGroup>
                label={t('parents.age')}
                value={ageGroup ?? '3-5'}
                onChange={setAgeGroup}
                choices={AGE_GROUPS.map((g) => ({
                  value: g,
                  label: `${t(`age.${g}.name` as MessageKey)} · ${AGE_DIGITS[language][g]}`,
                }))}
              />
              <ChoiceChips<Language>
                label={t('parents.language')}
                value={language}
                onChange={setLanguage}
                choices={LANGUAGES.map((l) => ({ value: l, label: LANGUAGE_NAMES[l] }))}
              />
              <ChoiceChips<DailyLimit>
                label={t('parents.limit')}
                value={limit}
                onChange={setLimit}
                choices={DAILY_LIMITS.map((m) => ({
                  value: m,
                  label: m === 0 ? t('parents.limitOff') : `${m} ${minutes}`,
                }))}
              />
              <Text style={[type.body, styles.soft]}>
                {t('parents.usedToday')}: {Math.floor(usedSeconds / 60)} {minutes}
              </Text>
              <LegalLinks />
            </>
          )}
          <BigButton label={t('common.back')} onPress={goBackOrHome} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', padding: space.xl },
  content: { width: '100%', maxWidth: 720, gap: space.xl },
  ink: { color: colors.ink },
  soft: { color: colors.inkSoft },
});
