import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { SectionColor, SectionKind } from '@fanoos/core';
import { colors, focus, radius, sectionPalette, space, touch } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { SectionIcon } from './SectionIcon';
import { noFocusOutline } from '../styles/noFocusOutline';

interface Props {
  readonly title: string;
  readonly icon: SectionKind;
  readonly color: SectionColor;
  readonly hint: string;
  readonly width: number;
  readonly onPress: () => void;
  /** Small label above the title, e.g. "Video" or "Game". */
  readonly badge?: string;
}

const LIFT = 6;
const TILE_MIN_HEIGHT = Math.max(touch.min * 2, 136);

/** A big, friendly button with a soft "3D" edge that sinks when pressed, so taps feel physical. */
export function Tile({ title, icon, color, hint, width, onPress, badge }: Props) {
  const palette = sectionPalette[color];
  const { type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={hint}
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
            <SectionIcon kind={icon} size={36 * scale} />
          </View>
          {badge ? <Text style={[type.label, styles.badge]}>{badge}</Text> : null}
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
  badge: { color: colors.ink, marginTop: space.md },
  title: { color: colors.ink, marginTop: space.xs },
});
