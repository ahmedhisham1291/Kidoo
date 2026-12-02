import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, focus, radius, space, touch } from '@fanoos/ui';
import { useLanguage } from '../i18n/LanguageProvider';
import { noFocusOutline } from '../styles/noFocusOutline';

interface Props {
  readonly label: string;
  readonly onPress: () => void;
  /** Takes the TV remote's focus when the screen opens. */
  readonly preferredFocus?: boolean;
}

/** Large primary button with a soft "3D" edge and a TV focus ring. */
export function BigButton({ label, onPress, preferredFocus = false }: Props) {
  const { type, scale } = useLanguage();
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      hasTVPreferredFocus={preferredFocus}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        noFocusOutline,
        { minHeight: touch.min * scale },
        focused && styles.focused,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[type.title, styles.text]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    borderBottomWidth: 5,
    borderBottomColor: colors.primaryPressed,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  focused: { borderWidth: focus.width, borderColor: colors.ink },
  pressed: { borderBottomWidth: 1, marginTop: 4 },
  text: { color: colors.onPrimary },
});
