import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Section } from '@kidoo/core';
import { localized } from '@kidoo/i18n';
import { colors, focus, radius, sectionPalette, space, touch } from '@kidoo/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { SectionIcon } from './SectionIcon';
import { noFocusOutline } from '../styles/noFocusOutline';

interface Props {
  readonly section: Section;
  readonly width: number;
  readonly onPress: () => void;
}

const LIFT = 6;
const TILE_MIN_HEIGHT = Math.max(touch.min * 2, 136);

/** A big, friendly button with a soft "3D" edge that sinks when pressed, so taps feel physical. */
export function SectionTile({ section, width, onPress }: Props) {
  const palette = sectionPalette[section.color];
  const { language, t, type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  const title = localized(section.title, language);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={t('a11y.opensSection')}
      style={[{ width, alignSelf: 'stretch' }, noFocusOutline]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.tile,
            {
              minHeight: Math.round(TILE_MIN_HEIGHT * scale),
              borderRadius: Math.round(radius.lg * scale),
              borderColor: focused ? focus.color : 'transparent',
              transform: [{ scale: focused ? 1.04 : 1 }],
              backgroundColor: palette.fill,
              borderBottomColor: palette.deep,
              borderBottomWidth: pressed ? 2 : LIFT,
              marginTop: pressed ? LIFT - 2 : 0,
            },
          ]}
        >
          <View style={[styles.iconBubble, { width: 56 * scale, height: 56 * scale }]}>
            <SectionIcon kind={section.kind} size={36 * scale} />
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
    borderWidth: focus.width,
    padding: space.lg,
    justifyContent: 'space-between',
  },
  iconBubble: {
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, marginTop: space.md, textAlign: 'auto' },
});
