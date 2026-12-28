import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { CameraCoach, cameraDisponible } from '@/components/app/CameraCoach';
import { DetailHead } from '@/components/app/Detail';
import { ouvrirPlus } from '@/components/app/ouvrirPlus';
import { SquatSuivi } from '@/components/app/SquatSuivi';
import { BigNumber, Button, Icon, Text, toast } from '@/components/ui';
import { locale, t } from '@/i18n';
import { bilanDefi, cibleJour, jourReussi, JOURS_DEFI, messageDefiSquats, totalPrevu, type Defi, type RythmeDefi } from '@/lib/defi';
import { cameraOuverte, essaisRestants } from '@/lib/essaisCamera';
import { isPremium } from '@/lib/premium';
import { enregistrerMuscuLibre } from '@/store/activites';
import { healthFlagged, useProfil } from '@/store/profil';
import { suivreEtape } from '@/store/suivi';
import { colors, fonts } from '@/theme';

const nombre = (n: number) => n.toLocaleString(locale());

/**
 * Défi 100 squats, 90 jours (28 déc. 2026) : la promesse de la pub TikTok tenue dans l'app. Mécanique de la page « Série » de
 * Process (grand chiffre au centre, pastille, bande de jours, 3 tuiles), habillage NÉA. Le défi et les ajouts à la main sont
 * gratuits ; le comptage par la caméra suit les essais gratuits puis NÉA Plus.
 */
export default function DefiEcran() {
  const defi = useProfil((s) => s.defi);
  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right', 'bottom']}>
      <DetailHead titre="Défi 100 squats" />
      {defi ? <EnCours defi={defi} /> : <Depart />}
    </SafeAreaView>
  );
}

function Depart() {
  const sante = useProfil((s) => s.health);
  const prudent = healthFlagged(sante);
  const [rythme, setRythme] = useState<RythmeDefi>('progressif');
  const choix: { id: RythmeDefi; titre: string; sous: string }[] = [
    { id: 'progressif', titre: 'Progressif', sous: '30 par jour, puis 10 de plus chaque semaine jusqu’à 100. Conseillé pour débuter.' },
    { id: 'cent', titre: '100 dès le jour 1', sous: 'Pour toi si tu fais déjà des squats. Découpe en 4 séries de 25.' },
  ];
  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.centre}>
          <SquatSuivi largeur={210} />
        </View>
        <Text style={styles.h1}>90 jours. Des squats chaque jour.</Text>
        <Text style={styles.intro}>Pose ton iPhone, la caméra compte et te corrige. Chaque jour réussi se coche dans ton calendrier.</Text>
        <View style={styles.choix} accessibilityRole="radiogroup">
          {choix.map((c) => {
            const on = rythme === c.id;
            return (
              <Pressable key={c.id} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => setRythme(c.id)} style={[styles.option, on && styles.optionOn]}>
                <View style={styles.flex}>
                  <Text weight="semibold" style={styles.optionTitre}>
                    {c.titre}
                  </Text>
                  <Text style={styles.optionSous}>{c.sous}</Text>
                </View>
                <View style={[styles.radio, on && styles.radioOn]}>{on && <Icon name="check" size={13} color={colors.onPrimary} strokeWidth={3} />}</View>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.note}>
          {prudent
            ? 'Tu as signalé un point de santé : demande l’avis d’un professionnel avant de commencer.'
            : 'Une douleur au genou, à la hanche ou au dos ? Arrête et repose-toi. Manquer un jour ne remet pas le défi à zéro.'}
        </Text>
      </ScrollView>
      <View style={styles.pied}>
        <Button
          label={`Commencer : ${nombre(totalPrevu(rythme))} squats`}
          onPress={() => {
            useProfil.getState().commencerDefi(rythme);
            suivreEtape('defi_commence', { rythme });
          }}
        />
      </View>
    </>
  );
}

const TAILLE = 232;
const RAYON = 104;
const TOUR = 2 * Math.PI * RAYON;

function EnCours({ defi }: { defi: Defi }) {
  const [camera, setCamera] = useState(false);
  const essais = useProfil((s) => s.essaisCamera);
  const b = bilanDefi(defi);
  const ok = b.fait >= b.cible;
  const part = Math.min(1, b.fait / b.cible);
  const plus = isPremium();

  const ajouter = (n: number) => {
    if (n <= 0) return;
    if (useProfil.getState().ajouterSquatsDefi(n)) {
      // Objectif du jour atteint : une activité au journal (XP, série, carte, Apple Santé), une seule fois par jour.
      const fait = bilanDefi(useProfil.getState().defi!).fait;
      const r = enregistrerMuscuLibre([{ id: 'squat_poids_corps', series: [{ reps: fait, kg: 0 }] }], Math.max(2, Math.round((fait * 3) / 60)), false);
      suivreEtape('defi_jour_reussi', { jour: b.jour });
      toast(r ? `Jour ${b.jour} réussi : +${r.xp} XP` : `Jour ${b.jour} réussi`);
    }
  };
  const filmer = () => (cameraOuverte(essais, plus) ? setCamera(true) : ouvrirPlus('defi'));
  const arreter = () =>
    Alert.alert(t('Arrêter le défi ?'), t('Ton calendrier et tes squats du défi seront effacés. Tes activités restent dans ton journal.'), [
      { text: t('Continuer le défi'), style: 'cancel' },
      { text: t('Arrêter'), style: 'destructive', onPress: () => useProfil.getState().arreterDefi() },
    ]);

  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.anneau}>
          <Svg width={TAILLE} height={TAILLE} style={StyleSheet.absoluteFill}>
            <Circle cx={TAILLE / 2} cy={TAILLE / 2} r={RAYON} stroke={colors.surface2} strokeWidth={14} fill="none" />
            {!b.fini && part > 0 && (
              <Circle
                cx={TAILLE / 2}
                cy={TAILLE / 2}
                r={RAYON}
                stroke={ok ? colors.good : colors.pink}
                strokeWidth={14}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${TOUR} ${TOUR}`}
                strokeDashoffset={TOUR * (1 - part)}
                transform={`rotate(-90 ${TAILLE / 2} ${TAILLE / 2})`}
              />
            )}
          </Svg>
          <Text variant="label">{b.fini ? 'Défi terminé' : `Jour ${b.jour} sur ${JOURS_DEFI}`}</Text>
          <BigNumber value={b.fini ? b.reussis : b.fait} size={76} />
          <Text style={styles.sur}>{b.fini ? 'jours réussis' : `sur ${b.cible} squats`}</Text>
        </View>
        <View style={[styles.pastille, ok && styles.pastilleOk]}>
          <Text weight="semibold" style={[styles.pastilleTxt, ok && styles.pastilleTxtOk]}>
            {b.fini ? 'Tu es allé au bout.' : ok ? 'Fait pour aujourd’hui' : b.fait > 0 ? `Encore ${b.cible - b.fait}` : 'On commence quand tu veux'}
          </Text>
        </View>

        {!b.fini && !ok && (
          <View style={styles.main}>
            {[5, 10, 25].map((n) => (
              <Pressable key={n} accessibilityRole="button" accessibilityLabel={`Ajouter ${n} squats`} onPress={() => ajouter(n)} style={({ pressed }) => [styles.plus, pressed && styles.presse]}>
                <Text weight="semibold" style={styles.plusTxt}>
                  +{n}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        <View style={styles.tuiles}>
          <Tuile icon="flame" v={nombre(b.serie)} t="Série actuelle" />
          <Tuile icon="check" v={nombre(b.reussis)} t="Jours réussis" />
          <Tuile icon="trend" v={nombre(b.total)} t="Squats en tout" />
        </View>

        <Text weight="semibold" style={styles.h2}>
          Tes 90 jours
        </Text>
        <View style={styles.grille}>
          {Array.from({ length: JOURS_DEFI }, (_, i) => {
            const n = i + 1;
            const fait = jourReussi(defi, n);
            const auj = n === b.jour && !b.fini;
            return (
              <View
                key={n}
                accessible
                accessibilityLabel={`Jour ${n} : ${fait ? 'réussi' : n < b.jour ? 'manqué' : `${cibleJour(defi.rythme, n)} squats`}`}
                style={[styles.case, n < b.jour && !fait && styles.casePassee, auj && styles.caseAuj, fait && styles.caseFaite]}
              >
                {fait ? <Icon name="check" size={13} color={colors.onPrimary} strokeWidth={3} /> : <Text style={[styles.caseTxt, auj && styles.caseTxtAuj]}>{n}</Text>}
              </View>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Button label="Défier un ami" variant="dark" icon="users" onPress={() => void Share.share({ message: messageDefiSquats(b) }).catch(() => undefined)} />
          <Text accessibilityRole="button" style={styles.arreter} onPress={arreter}>
            {b.fini ? 'Recommencer un défi' : 'Arrêter le défi'}
          </Text>
        </View>
      </ScrollView>
      {!b.fini && cameraDisponible() && (
        <View style={styles.pied}>
          <Button label={ok ? 'Encore une série' : 'Compter avec la caméra'} icon="camera" onPress={filmer} />
          {!plus && (
            <Text style={styles.essais}>
              {essaisRestants(essais) > 0 ? `Essais gratuits de la caméra : ${essaisRestants(essais)}` : 'Caméra illimitée avec NÉA Plus. L’ajout à la main reste gratuit.'}
            </Text>
          )}
        </View>
      )}
      {!b.fini && !cameraDisponible() && (
        <View style={styles.pied}>
          <Button label="Retour à l'accueil" variant="dark" onPress={() => (router.canGoBack() ? router.back() : router.replace('/accueil'))} />
        </View>
      )}
      <CameraCoach exo={camera ? 'squat_poids_corps' : null} cible={ok ? undefined : b.cible - b.fait} onBilan={(s) => ajouter(s.reps)} onClose={() => setCamera(false)} />
    </>
  );
}

function Tuile({ icon, v, t }: { icon: 'flame' | 'check' | 'trend'; v: string; t: string }) {
  return (
    <View style={styles.tuile}>
      <Icon name={icon} size={18} color={colors.textSecondary} />
      <Text weight="bold" style={styles.tuileV} numberOfLines={1} adjustsFontSizeToFit>
        {v}
      </Text>
      <Text style={styles.tuileT}>{t}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1, minWidth: 0 },
  scroll: { paddingHorizontal: 20, paddingBottom: 28 },
  centre: { alignItems: 'center', marginTop: 8 },
  h1: { ...fonts.bold, fontSize: 30, lineHeight: 36, letterSpacing: -0.6, marginTop: 14 },
  h2: { fontSize: 18, lineHeight: 23, marginTop: 30, marginBottom: 12 },
  intro: { fontSize: 16, lineHeight: 22, color: colors.textSecondary, marginTop: 8 },
  choix: { gap: 10, marginTop: 22 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 18, borderWidth: 2, borderColor: colors.surface, backgroundColor: colors.surface },
  optionOn: { borderColor: colors.pink },
  optionTitre: { fontSize: 17, lineHeight: 22 },
  optionSous: { fontSize: 14, lineHeight: 19, color: colors.textSecondary, marginTop: 2 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: colors.border2, alignItems: 'center', justifyContent: 'center' },
  radioOn: { backgroundColor: colors.pink, borderColor: colors.pink },
  note: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary, marginTop: 16 },
  anneau: { alignSelf: 'center', width: TAILLE, height: TAILLE, alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  sur: { fontSize: 15, lineHeight: 20, color: colors.textSecondary },
  pastille: { alignSelf: 'center', marginTop: 16, paddingHorizontal: 16, height: 36, borderRadius: 18, backgroundColor: colors.surface2, justifyContent: 'center' },
  pastilleOk: { backgroundColor: colors.good },
  pastilleTxt: { fontSize: 14.5, lineHeight: 19 },
  pastilleTxtOk: { color: colors.onPrimary },
  main: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 16 },
  plus: { minWidth: 72, height: 44, borderRadius: 22, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  plusTxt: { fontSize: 16, lineHeight: 21, fontVariant: ['tabular-nums'] },
  presse: { opacity: 0.7 },
  tuiles: { flexDirection: 'row', gap: 10, marginTop: 24 },
  tuile: { flex: 1, padding: 14, borderRadius: 18, backgroundColor: colors.surface, gap: 4 },
  tuileV: { fontSize: 24, lineHeight: 30, fontVariant: ['tabular-nums'] },
  tuileT: { fontSize: 12.5, lineHeight: 16, color: colors.textSecondary },
  grille: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  case: { width: '8.4%', aspectRatio: 1, borderRadius: 8, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  casePassee: { opacity: 0.45 },
  caseAuj: { borderWidth: 2, borderColor: colors.text },
  caseFaite: { backgroundColor: colors.pink, opacity: 1 },
  caseTxt: { fontSize: 11, lineHeight: 14, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
  caseTxtAuj: { color: colors.text },
  actions: { marginTop: 28, gap: 4 },
  arreter: { fontSize: 14, lineHeight: 19, color: colors.textSecondary, textAlign: 'center', paddingVertical: 14 },
  pied: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 10 },
  essais: { fontSize: 13, lineHeight: 17, color: colors.textSecondary, textAlign: 'center', marginTop: 8 },
});
