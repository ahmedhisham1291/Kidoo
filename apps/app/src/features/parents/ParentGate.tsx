import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { makeGateChallenge, passesGate } from '@fanoos/core';
import { colors, radius, space, typeFor } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { useLanguage } from '../../i18n/LanguageProvider';

/**
 * Adult check shown before parent settings and before extra screen time. One wrong answer
 * replaces the question, so a child cannot find the answer by trying every button.
 */
export function ParentGate({ onPass }: { readonly onPass: () => void }) {
  const { language, t, type, scale } = useLanguage();
  const latin = typeFor('en', scale);
  const [challenge, setChallenge] = useState(() => makeGateChallenge());
  const [wrong, setWrong] = useState(false);

  const choose = (choice: number) => {
    if (passesGate(challenge, choice)) {
      onPass();
      return;
    }
    setWrong(true);
    setChallenge(makeGateChallenge());
  };

  return (
    <View style={styles.card}>
      <Text style={[type.title, styles.ink]} accessibilityRole="header">
        {t('gate.title')}
      </Text>
      <Text style={[type.body, styles.ink]}>
        {t('gate.question')}{' '}
        <Text style={latin.title}>
          {challenge.a} × {challenge.b}
        </Text>
        {language === 'ar' ? '؟' : '?'}
      </Text>
      <View style={styles.options}>
        {challenge.options.map((o, i) => (
          <View key={`${challenge.a}-${challenge.b}-${o}`} style={styles.option}>
            <BigButton label={String(o)} onPress={() => choose(o)} preferredFocus={i === 0} />
          </View>
        ))}
      </View>
      {wrong ? (
        <Text style={[type.body, styles.soft]} accessibilityLiveRegion="polite">
          {t('gate.wrong')}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: space.xl,
    gap: space.lg,
  },
  options: { flexDirection: 'row', gap: space.md, flexWrap: 'wrap' },
  option: { flexGrow: 1, minWidth: 96 },
  ink: { color: colors.ink },
  soft: { color: colors.inkSoft },
});
