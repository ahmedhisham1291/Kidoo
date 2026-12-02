import { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { starsForAttempt } from '@fanoos/core';
import { localized } from '@fanoos/i18n';
import { colors, space } from '@fanoos/ui';
import { BigButton } from '../../components/BigButton';
import { useLessons } from '../../data/ContentProvider';
import { useProgress } from '../../data/ProgressProvider';
import { GamePlayer } from '../game/GamePlayer';
import { useAgeGroup } from '../../data/ProfileProvider';
import { useLanguage } from '../../i18n/LanguageProvider';
import { goBackOrHome } from '../../navigation';
import { MAX_CONTENT_WIDTH } from '../home/grid';
import { VideoPlayer } from './VideoPlayer';

export function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { language, t, type, scale } = useLanguage();
  const ageGroup = useAgeGroup();
  const { width } = useWindowDimensions();
  const lesson = useLessons().find((l) => l.id === id);
  const { record } = useProgress();
  const onComplete = useCallback(
    (correct: number, total: number) => {
      if (lesson) record(lesson.id, starsForAttempt(correct, total));
    },
    [lesson, record],
  );
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH * scale) - space.xl * scale * 2;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.content, { width: contentWidth }]}>
          {!lesson ? (
            <Text style={[type.hero, styles.text]}>{t('lesson.notFound')}</Text>
          ) : (
            <>
              <Text style={[type.hero, styles.text]} accessibilityRole="header">
                {localized(lesson.title, language)}
              </Text>
              {lesson.format === 'video' ? (
                <VideoPlayer playbackId={lesson.playbackId} label={t('a11y.videoPlayer')} />
              ) : (
                <GamePlayer
                  game={lesson.game}
                  language={language}
                  ageGroup={ageGroup}
                  label={t('a11y.game')}
                  onComplete={onComplete}
                  onExit={goBackOrHome}
                />
              )}
            </>
          )}
          <BigButton label={t('common.back')} onPress={goBackOrHome} preferredFocus />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.ground },
  scroll: { alignItems: 'center', paddingVertical: space.xl },
  content: { gap: space.xl },
  text: { color: colors.ink, textAlign: 'center' },
});
