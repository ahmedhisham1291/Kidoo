import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { sectionsForChild } from '@kidoo/core';
import { colors, radius, space, type } from '@kidoo/ui';
import { SectionTile } from '../../components/SectionTile';
import { loadSections } from '../../data/sections';
import { GRID_GAP, MAX_CONTENT_WIDTH, columnsForWidth, tileWidth } from './grid';

// Until child profiles exist (Phase 1), show the youngest group's sections.
const AGE_GROUP = '3-5' as const;
const H_PADDING = space.xl;

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const sections = useMemo(() => sectionsForChild(loadSections(), AGE_GROUP), []);
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - H_PADDING * 2;
  const columns = columnsForWidth(width);
  const tile = tileWidth(contentWidth, columns);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.content, { width: contentWidth }]}>
          <View style={styles.header}>
            <Text style={styles.wordmark} accessibilityRole="header">
              kidoo
            </Text>
            <View style={styles.stars} accessibilityLabel="0 stars">
              <Svg width={20} height={20} viewBox="0 0 24 24" accessibilityElementsHidden>
                <Path
                  d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"
                  fill={colors.star}
                />
              </Svg>
              <Text style={styles.starsText}>0</Text>
            </View>
          </View>

          <Text style={styles.hero}>What shall we learn today?</Text>

          <View style={[styles.grid, { gap: GRID_GAP }]}>
            {sections.map((section) => (
              <SectionTile
                key={section.id}
                section={section}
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
  wordmark: { ...type.hero, color: colors.primary },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },
  starsText: { ...type.label, color: colors.ink },
  hero: { ...type.title, color: colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
});
