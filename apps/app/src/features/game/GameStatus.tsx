import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { useLanguage } from '../../i18n/LanguageProvider';

/** Loading spinner or a friendly error while the game is fetched and verified. */
export function GameStatus({
  status,
  onRetry,
}: {
  readonly status: 'loading' | 'error';
  readonly onRetry?: () => void;
}) {
  const { t, type } = useLanguage();
  return (
    <View style={styles.box} accessibilityLiveRegion="polite">
      {status === 'loading' ? <ActivityIndicator size="large" color={colors.primary} /> : null}
      <Text style={[type.title, styles.text]}>
        {t(status === 'loading' ? 'game.loading' : 'game.loadError')}
      </Text>
      {status === 'error' && onRetry ? (
        <BigButton label={t('common.retry')} onPress={onRetry} preferredFocus />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.lg,
    padding: space.xl,
  },
  text: { color: colors.ink, textAlign: 'center' },
});
