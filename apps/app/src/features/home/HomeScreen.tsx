import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { sectionsForChild } from '@fanoos/core';
import { localized } from '@fanoos/i18n';
import { colors, radius, space, typeFor } from '@fanoos/ui';
import { LanguageSwitch } from '../../components/LanguageSwitch';
import { ParentsButton } from '../../components/ParentsButton';
import { Tile } from '../../components/Tile';
import { useLanguage } from '../../i18n/LanguageProvider';
import { useSections } from '../../data/ContentProvider';
import { useProfile } from '../../data/ProfileProvider';
import { useProgress } from '../../data/ProgressProvider';
import { useScreenTime } from '../../data/ScreenTimeProvider';
import { TimeUpScreen } from '../parents/TimeUpScreen';
import { GRID_GAP, MAX_CONTENT_WIDTH, columnsForWidth, tileWidth } from './grid';

const H_PADDING = space.xl;

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const { language, t, type, scale } = useLanguage();
  // The brand wordmark and digits always use the Latin face.
  const latin = typeFor('en', scale);
  const all = useSections();
  const { totalStars } = useProgress();
  const { ageGroup, loaded } = useProfile();
  const { timeUp } = useScreenTime();
  const sections = useMemo(
    () => (ageGroup ? sectionsForChild(all, ageGroup) : []),
    [all, ageGroup],
  );
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH * scale) - H_PADDING * scale * 2;
  const columns = columnsForWidth(width);
  const tile = tileWidth(contentWidth, columns, GRID_GAP * scale);

  if (!loaded) return null;
  if (!ageGroup) return <Redirect href="/welcome" />;
  if (timeUp) return <TimeUpScreen />;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.content, { width: contentWidth }]}>
          <View style={styles.header}>
            <Text style={[latin.hero, styles.wordmark]} accessibilityRole="header">
              fanoos
            </Text>
            <View style={styles.headerEnd}>
              <ParentsButton />
              <LanguageSwitch />
              <View
                style={styles.stars}
                accessibilityLabel={`${t('home.starsLabel')}: ${totalStars}`}
              >
                <Svg
                  width={20 * scale}
                  height={20 * scale}
                  viewBox="0 0 24 24"
                  accessibilityElementsHidden
                >
                  <Path
                    d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"
                    fill={colors.star}
                  />
                </Svg>
                <Text style={[latin.label, styles.starsText]}>{totalStars}</Text>
              </View>
            </View>
          </View>

          <Text style={[type.title, styles.hero]}>{t('home.title')}</Text>

          <View style={[styles.grid, { gap: GRID_GAP * scale }]}>
            {sections.map((section) => (
              <Tile
                key={section.id}
                title={localized(section.title, language)}
                icon={section.kind}
                color={section.color}
                hint={t('a11y.opensSection')}
                width={tile}
                onPress={() =>
                  router.push({ pathname: '/section/[id]', params: { id: section.id } })
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', paddingVertical: space.xl },
  content: { gap: space.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerEnd: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  wordmark: { color: colors.primary },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },
  starsText: { color: colors.ink },
  hero: { color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
});
