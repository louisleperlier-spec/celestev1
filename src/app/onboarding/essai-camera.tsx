import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CameraCoach, cameraDisponible } from '@/components/app/CameraCoach';
import { SquatSuivi } from '@/components/app/SquatSuivi';
import { BigNumber, Button, Icon, Text, type IconName } from '@/components/ui';
import { scoreForme } from '@/lib/essaisCamera';
import type { Suivi } from '@/lib/mouvement';
import { suivreEtape } from '@/store/suivi';
import { colors, fonts } from '@/theme';

const CIBLE = 5;

const ETAPES: readonly (readonly [IconName, string])[] = [
  ['camera', 'Pose ton iPhone contre un mur, à hauteur de genou.'],
  ['user', 'Recule de deux mètres : on doit te voir en entier.'],
  ['bulle', 'NÉA compte à voix haute et corrige ta posture.'],
];

/**
 * Le moment fort de l'onboarding, avant le prix (28 déc. 2026) : 5 squats devant la caméra. Ce que NÉA fait de plus rare se vit
 * au lieu de se lire. Facultatif, jamais proposé si le questionnaire santé a une case cochée ou sans caméra (voir `pret`).
 */
export default function EssaiCamera() {
  const [ouvert, setOuvert] = useState(false);
  const [bilan, setBilan] = useState<Suivi | null>(null);
  useEffect(() => suivreEtape('test_camera_vu'), []);

  const suite = () => router.push({ pathname: '/plus', params: { suite: 'compte', de: 'onboarding' } });
  const fait = bilan && bilan.reps > 0 ? bilan : null;
  const score = fait ? scoreForme(fait) : 0;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {fait ? (
          <>
            <Text variant="label">Ton premier test</Text>
            <BigNumber value={score} unit="/ 100" size={96} unitSize={24} style={styles.score} color={score >= 80 ? colors.good : colors.text} />
            <Text weight="semibold" style={styles.scoreSous}>
              Score de forme
            </Text>
            <Text style={styles.titre}>{score >= 80 ? 'Belle technique.' : 'NÉA a trouvé quoi corriger.'}</Text>
            <Text style={styles.sous}>
              {score >= 80 ? 'On garde cette forme et on ajoute des reps.' : 'C’est normal au début. Ton coach te le dira en direct, à chaque rep.'}
            </Text>
            <View style={styles.tuiles}>
              <Tuile v={fait.reps} t="reps comptées" />
              <Tuile v={fait.propres} t="propres" />
              <Tuile v={fait.reps - fait.propres + fait.partielles} t="à corriger" />
            </View>
          </>
        ) : (
          <>
            <SquatSuivi largeur={230} />
            <Text style={styles.titre}>Montre-moi {CIBLE} squats</Text>
            <Text style={styles.sous}>30 secondes pour voir ton coach en action.</Text>
            <View style={styles.etapes}>
              {ETAPES.map(([ic, t]) => (
                <View key={t} style={styles.etape}>
                  <Icon name={ic} size={20} color={colors.text} />
                  <Text style={styles.etapeTxt}>{t}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.prive}>Rien n’est filmé ni envoyé : tout se passe sur ton iPhone.</Text>
          </>
        )}
      </ScrollView>
      <View style={styles.pied}>
        {fait ? (
          <Button label="Continuer avec mon coach" arrow onPress={suite} />
        ) : (
          <>
            {/* Sans caméra (navigateur, vieux build), l'écran mène directement à la suite. */}
            <Button label={bilan ? 'Réessayer' : 'Ouvrir la caméra'} icon="camera" onPress={() => (cameraDisponible() ? setOuvert(true) : suite())} />
            <Text
              accessibilityRole="button"
              style={styles.passer}
              onPress={() => {
                suivreEtape('test_camera_passe');
                suite();
              }}
            >
              Plus tard
            </Text>
          </>
        )}
      </View>
      <CameraCoach
        exo={ouvert ? 'squat_poids_corps' : null}
        cible={CIBLE}
        offert
        onBilan={(s) => {
          setBilan(s);
          if (s.reps > 0) suivreEtape('test_camera_fait', { reps: s.reps });
        }}
        onClose={() => setOuvert(false)}
      />
    </SafeAreaView>
  );
}

function Tuile({ v, t }: { v: number; t: string }) {
  return (
    <View style={styles.tuile}>
      <Text weight="bold" style={styles.tuileV}>
        {v}
      </Text>
      <Text style={styles.tuileT}>{t}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 20 },
  titre: { ...fonts.bold, fontSize: 30, lineHeight: 36, letterSpacing: -0.6, textAlign: 'center', marginTop: 18 },
  sous: { fontSize: 16, lineHeight: 22, color: colors.textSecondary, textAlign: 'center', marginTop: 8 },
  etapes: { alignSelf: 'stretch', gap: 16, marginTop: 26, padding: 18, borderRadius: 20, backgroundColor: colors.surface },
  etape: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  etapeTxt: { flex: 1, fontSize: 15.5, lineHeight: 21 },
  prive: { fontSize: 13, lineHeight: 18, color: colors.textSecondary, textAlign: 'center', marginTop: 14 },
  score: { marginTop: 12 },
  scoreSous: { fontSize: 15, lineHeight: 20, color: colors.textSecondary },
  tuiles: { alignSelf: 'stretch', flexDirection: 'row', gap: 10, marginTop: 26 },
  tuile: { flex: 1, padding: 14, borderRadius: 18, backgroundColor: colors.surface, gap: 2 },
  tuileV: { fontSize: 26, lineHeight: 32, fontVariant: ['tabular-nums'] },
  tuileT: { fontSize: 13, lineHeight: 17, color: colors.textSecondary },
  pied: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 12 },
  passer: { fontSize: 15, lineHeight: 20, color: colors.textSecondary, textAlign: 'center', paddingVertical: 14 },
});
