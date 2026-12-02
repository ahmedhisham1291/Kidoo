import { brand, colors } from '@fanoos/ui';
import { decorative } from '../styles/decorative';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

/**
 * Fanoos, the friendly lantern. The same drawing is in assets/brand/fanoos-mascot.svg, which the
 * app icon and splash screen are rendered from, so keep the two in step.
 */
export function FanoosMascot({
  size,
  glow = true,
}: {
  readonly size: number;
  readonly glow?: boolean;
}) {
  return (
    <Svg width={size} height={size * 1.2} viewBox="0 0 200 240" {...decorative}>
      <Defs>
        <RadialGradient id="fanoosGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={brand.glow} stopOpacity="0.9" />
          <Stop offset="1" stopColor={brand.glow} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      {glow ? <Circle cx="100" cy="124" r="98" fill="url(#fanoosGlow)" /> : null}
      <Circle cx="100" cy="18" r="10" fill="none" stroke={brand.ring} strokeWidth="6" />
      <Path d="M64 54 Q100 14 136 54 Z" fill={brand.goldDeep} />
      <Rect x="58" y="50" width="84" height="14" rx="7" fill={brand.goldBand} />
      <Path d="M64 64 L136 64 L152 118 L136 180 L64 180 L48 118 Z" fill={brand.gold} />
      <Path d="M75 76 L125 76 L138 118 L125 168 L75 168 L62 118 Z" fill={brand.glass} />
      <Ellipse cx="86" cy="110" rx="6.5" ry="8" fill={colors.ink} />
      <Ellipse cx="114" cy="110" rx="6.5" ry="8" fill={colors.ink} />
      <Circle cx="88.5" cy="107" r="2.2" fill={brand.eyeShine} />
      <Circle cx="116.5" cy="107" r="2.2" fill={brand.eyeShine} />
      <Circle cx="76" cy="128" r="7" fill={brand.cheek} />
      <Circle cx="124" cy="128" r="7" fill={brand.cheek} />
      <Path
        d="M88 130 Q100 144 112 130"
        stroke={colors.ink}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <Rect x="58" y="178" width="84" height="14" rx="7" fill={brand.goldBand} />
      <Path d="M74 192 L126 192 L116 212 L84 212 Z" fill={brand.goldDeep} />
    </Svg>
  );
}
