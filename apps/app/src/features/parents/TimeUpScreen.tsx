import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { useScreenTime } from '../../data/ScreenTimeProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { ParentGate } from './ParentGate';

/** Shown in place of the home screen once today's screen time is used up. Only a parent can add time. */
export function TimeUpScreen() {
  const { t, type, scale } = useLanguage();
  const { grantExtra } = useScreenTime();
  const [asking, setAsking] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.content}>
          {asking ? (
            <ParentGate
              onPass={() => {
                setAsking(false);
                grantExtra();
              }}
            />
          ) : (
            <>
              <View style={styles.center}>
                <Svg
                  width={160 * scale}
                  height={160 * scale}
                  viewBox="0 0 120 120"
                  accessibilityElementsHidden
                >
                  <Circle cx="60" cy="60" r="56" fill="#CDBBFF" />
                  <Path d="M78 30a32 32 0 1 0 12 52A26 26 0 1 1 78 30z" fill={colors.star} />
                  <Circle cx="40" cy="38" r="3" fill={colors.surface} />
                  <Circle cx="30" cy="62" r="2" fill={colors.surface} />
                </Svg>
              </View>
              <Text style={[type.hero, styles.ink, styles.center]} accessibilityRole="header">
                {t('timeUp.title')}
              </Text>
              <Text style={[type.body, styles.ink, styles.center]}>{t('timeUp.body')}</Text>
              <BigButton
                label={t('parents.button')}
                onPress={() => setAsking(true)}
                preferredFocus
              />
            </>
          )}
          {asking ? <BigButton label={t('common.back')} onPress={() => setAsking(false)} /> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: space.xl },
  content: { width: '100%', maxWidth: 560, gap: space.lg, alignItems: 'stretch' },
  ink: { color: colors.ink },
  center: { textAlign: 'center', alignSelf: 'center' },
});
