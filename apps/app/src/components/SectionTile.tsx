import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Section } from '@kidoo/core';
import { localized } from '@kidoo/i18n';
import { colors, radius, sectionPalette, space, touch } from '@kidoo/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { SectionIcon } from './SectionIcon';

interface Props {
  readonly section: Section;
  readonly width: number;
  readonly onPress: () => void;
}

const LIFT = 6;

/** A big, friendly button with a soft "3D" edge that sinks when pressed, so taps feel physical. */
export function SectionTile({ section, width, onPress }: Props) {
  const palette = sectionPalette[section.color];
  const { language, t, type } = useLanguage();
  const title = localized(section.title, language);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={t('a11y.opensSection')}
      style={{ width, alignSelf: 'stretch' }}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.tile,
            {
              backgroundColor: palette.fill,
              borderBottomColor: palette.deep,
              borderBottomWidth: pressed ? 2 : LIFT,
              marginTop: pressed ? LIFT - 2 : 0,
            },
          ]}
        >
          <View style={styles.iconBubble}>
            <SectionIcon kind={section.kind} />
          </View>
          <Text style={[type.tile, styles.title]} numberOfLines={2}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    minHeight: Math.max(touch.min * 2, 136),
    borderRadius: radius.lg,
    padding: space.lg,
    justifyContent: 'space-between',
  },
  iconBubble: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, marginTop: space.md, textAlign: 'auto' },
});
