import { brand, colors } from '@tamra/ui';
import { decorative } from '../styles/decorative';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';

/**
 * Tamra, the friendly date. The same drawing is in assets/brand/tamra-mascot.svg, which the
 * app icon and splash screen are rendered from, so keep the two in step.
 */
export function TamraMascot({
  size,
  glow = true,
}: {
  readonly size: number;
  readonly glow?: boolean;
}) {
  return (
    <Svg width={size} height={size * 1.2} viewBox="0 0 200 240" {...decorative}>
      <Defs>
        <RadialGradient id="tamraGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={brand.glow} stopOpacity="0.9" />
          <Stop offset="1" stopColor={brand.glow} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      {glow ? <Circle cx="100" cy="132" r="98" fill="url(#tamraGlow)" /> : null}
      <Path
        d="M100 46 Q97 34 101 22"
        stroke={brand.dateDeep}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <Path d="M100 30 Q122 6 150 18 Q132 46 100 30 Z" fill={brand.leaf} />
      <Path
        d="M104 29 Q126 22 142 20"
        stroke={brand.leafDeep}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <Ellipse cx="100" cy="138" rx="58" ry="92" fill={brand.date} />
      <Path d="M46 176 Q100 238 154 176 Q140 226 100 230 Q60 226 46 176 Z" fill={brand.dateDeep} />
      <Path d="M80 52 Q100 38 120 52 Q110 62 100 56 Q90 62 80 52 Z" fill={brand.dateDeep} />
      <Path
        d="M54 112 Q60 124 56 136"
        stroke={brand.dateDeep}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M146 104 Q140 118 145 130"
        stroke={brand.dateDeep}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <Ellipse
        cx="72"
        cy="92"
        rx="8"
        ry="20"
        rotation={18}
        origin="72, 92"
        fill={brand.shine}
        opacity={0.75}
      />
      <Ellipse cx="100" cy="144" rx="42" ry="38" fill={brand.face} />
      <Ellipse cx="85" cy="136" rx="6.5" ry="8" fill={colors.ink} />
      <Ellipse cx="115" cy="136" rx="6.5" ry="8" fill={colors.ink} />
      <Circle cx="87.5" cy="133" r="2.2" fill={brand.eyeShine} />
      <Circle cx="117.5" cy="133" r="2.2" fill={brand.eyeShine} />
      <Circle cx="74" cy="154" r="7" fill={brand.cheek} />
      <Circle cx="126" cy="154" r="7" fill={brand.cheek} />
      <Path
        d="M89 156 Q100 169 111 156"
        stroke={colors.ink}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}
