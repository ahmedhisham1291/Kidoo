import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { lessonsForSection } from '@kidoo/core';
import { localized } from '@kidoo/i18n';
import { colors, radius, sectionPalette, space } from '@kidoo/ui';
import { BigButton } from '../../components/BigButton';
import { SectionIcon } from '../../components/SectionIcon';
import { Tile } from '../../components/Tile';
import { useLessons, useSections } from '../../data/ContentProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { goBackOrHome } from '../../navigation';
import { GRID_GAP, MAX_CONTENT_WIDTH, columnsForWidth, tileWidth } from '../home/grid';

// Until child profiles exist, show the youngest group's lessons (same as the home screen).
const AGE_GROUP = '3-5' as const;

export function SectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { language, t, type, scale } = useLanguage();
  const { width } = useWindowDimensions();
  const section = useSections().find((s) => s.id === id);
  const allLessons = useLessons();
  const lessons = useMemo(
    () => (section ? lessonsForSection(allLessons, section.id, AGE_GROUP) : []),
    [allLessons, section],
  );

  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH * scale) - space.xl * scale * 2;
  const columns = columnsForWidth(width);
  const gap = GRID_GAP * scale;
  const tile = tileWidth(contentWidth, columns, gap);
  const palette = section ? sectionPalette[section.color] : null;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.content, { width: contentWidth }]}>
          {section && palette ? (
            <View style={[styles.hero, { backgroundColor: palette.fill }]}>
              <View style={[styles.iconBubble, { width: 72 * scale, height: 72 * scale }]}>
                <SectionIcon kind={section.kind} size={44 * scale} />
              </View>
              <Text style={[type.hero, styles.title]} accessibilityRole="header">
                {localized(section.title, language)}
              </Text>
            </View>
          ) : (
            <Text style={[type.hero, styles.title]}>{t('section.notFound')}</Text>
          )}

          {section && lessons.length === 0 ? (
            <Text style={[type.body, styles.note]}>{t('section.comingSoon')}</Text>
          ) : null}

          {section && lessons.length > 0 ? (
            <View style={[styles.grid, { gap }]}>
              {lessons.map((lesson) => (
                <Tile
                  key={lesson.id}
                  title={localized(lesson.title, language)}
                  icon={lesson.format === 'video' ? 'videos' : 'games'}
                  badge={t(lesson.format === 'video' ? 'lesson.video' : 'lesson.game')}
                  color={section.color}
                  hint={t('a11y.opensLesson')}
                  width={tile}
                  onPress={() =>
                    router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })
                  }
                />
              ))}
            </View>
          ) : null}

          <BigButton
            label={t('section.backHome')}
            onPress={goBackOrHome}
            preferredFocus={lessons.length === 0}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', paddingVertical: space.xl },
  content: { gap: space.xl },
  hero: {
    borderRadius: radius.xl,
    padding: space.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.lg,
  },
  iconBubble: {
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, flexShrink: 1 },
  note: { color: colors.ink, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
});
