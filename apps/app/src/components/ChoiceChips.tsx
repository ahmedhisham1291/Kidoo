import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, focus, radius, space, touch } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { noFocusOutline } from '../styles/noFocusOutline';

export interface Choice<T> {
  readonly value: T;
  readonly label: string;
}

function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.chip,
        noFocusOutline,
        { minHeight: touch.min * scale, minWidth: touch.min * scale },
        selected && styles.selected,
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[type.label, selected ? styles.selectedText : styles.text]}>{label}</Text>
    </Pressable>
  );
}

/** A row of large single-choice buttons for parent settings. */
export function ChoiceChips<T extends string | number>({
  label,
  choices,
  value,
  onChange,
}: {
  readonly label: string;
  readonly choices: readonly Choice<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}) {
  const { type } = useLanguage();
  return (
    <View style={styles.group} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={[type.title, styles.text]}>{label}</Text>
      <View style={styles.row}>
        {choices.map((c) => (
          <Chip
            key={String(c.value)}
            label={c.label}
            selected={c.value === value}
            onPress={() => onChange(c.value)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.shadow,
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  focused: { borderColor: focus.color, borderWidth: focus.width },
  pressed: { opacity: 0.8 },
  text: { color: colors.ink },
  selectedText: { color: colors.onPrimary },
});
