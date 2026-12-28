import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

import { DECO_IMAGES } from '@/data/images';
import { colors } from '@/theme';

/** Articulations d'Axel sur `deco/axel_squat.webp` (l'illustration de l'exercice, sans l'ombre au sol) (900 × 947). */
const P = {
  epaule: [318, 345],
  coude: [400, 382],
  main: [575, 392],
  hanche: [285, 570],
  genou: [345, 662],
  cheville: [272, 800],
  hanche2: [478, 575],
  genou2: [588, 662],
  cheville2: [505, 782],
} as const;
const OS: readonly (readonly [keyof typeof P, keyof typeof P])[] = [
  ['epaule', 'coude'],
  ['coude', 'main'],
  ['epaule', 'hanche'],
  ['hanche', 'hanche2'],
  ['hanche', 'genou'],
  ['genou', 'cheville'],
  ['hanche2', 'genou2'],
  ['genou2', 'cheville2'],
];

/** Axel en squat avec le squelette du coach caméra dessus : ce que fait la fonction, sans fausse capture d'écran. */
export function SquatSuivi({ largeur }: { largeur: number }) {
  return (
    <View style={{ width: largeur, height: (largeur * 947) / 900 }}>
      <Image source={DECO_IMAGES.squat} style={StyleSheet.absoluteFill} contentFit="contain" />
      <Svg viewBox="0 0 900 947" style={StyleSheet.absoluteFill}>
        {OS.map(([a, b]) => (
          <Line key={a + b} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={colors.green} strokeWidth={14} strokeLinecap="round" opacity={0.9} />
        ))}
        {Object.entries(P).map(([k, [x, y]]) => (
          <Circle key={k} cx={x} cy={y} r={19} fill={colors.text} stroke={colors.green} strokeWidth={9} />
        ))}
      </Svg>
    </View>
  );
}
