import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DAILY_LIMITS, type DailyLimit } from '@fanoos/core';
import { LANGUAGES, type Language } from '@fanoos/i18n';
import { colors, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { ChoiceChips } from '../../components/ChoiceChips';
import { LegalLinks } from '../../components/LegalLinks';
import { useScreenTime } from '../../data/ScreenTimeProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { goBackOrHome } from '../../navigation';
import { ParentGate } from './ParentGate';

const LANGUAGE_NAMES: Record<Language, string> = { ar: 'العربية', en: 'English' };

/** Parent settings behind the adult check: age group, language and daily screen time. */
export function ParentsScreen() {
  const { language, setLanguage, t, type } = useLanguage();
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
