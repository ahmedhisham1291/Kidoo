import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { SectionKind } from '@fanoos/core';
import { colors } from '@fanoos/ui';
import { decorative } from '../styles/decorative';

interface Props {
  readonly kind: SectionKind;
  readonly size?: number;
}

/** Simple, bold line icons so pre-readers recognise a section without reading its title. */
export function SectionIcon({ kind, size = 36 }: Props) {
  const stroke = {
    stroke: colors.ink,
    strokeWidth: 2.2,
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...decorative}>
      {kind === 'letters' && (
        <>
          <Path d="M4 19 8.5 6h1L14 19M5.6 15h7.3" {...stroke} />
          <Path d="M17 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Zm2.5 0V19" {...stroke} />
        </>
      )}
      {kind === 'words' && (
        <>
          <Path d="M4 5h16v11H9l-5 4z" {...stroke} />
          <Path d="M8 9.5h8M8 12.5h5" {...stroke} />
        </>
      )}
      {kind === 'manners' && (
        <Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" {...stroke} />
      )}
      {kind === 'games' && (
        <>
          <Rect x="2" y="7" width="20" height="11" rx="5" {...stroke} />
          <Path d="M7 11v3M5.5 12.5h3" {...stroke} />
          <Circle cx="16" cy="11.5" r="1" fill={colors.ink} />
          <Circle cx="18" cy="13.5" r="1" fill={colors.ink} />
        </>
      )}
      {kind === 'videos' && (
        <>
          <Rect x="2" y="5" width="20" height="14" rx="4" {...stroke} />
          <Path d="M10 9l5 3-5 3z" fill={colors.ink} />
        </>
      )}
    </Svg>
  );
}
