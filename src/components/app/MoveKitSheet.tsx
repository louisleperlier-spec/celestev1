import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, Text } from '@/components/ui';
import { MOVEKIT_ATTRIBUTION, moveKit, NIVEAU_MOVEKIT, type ExerciceMoveKit } from '@/data/movekit';
import { enAnglais } from '@/i18n';
import { NOM_MUSCLE, type Muscle } from '@/lib/corps';
import { colors, mix } from '@/theme';

import { CarteMuscles } from './CarteMuscles';
import { Sheet } from './Sheet';

/** Nom affiché d'un exercice MoveKit (anglais si l'app est en anglais). */
export const nomMoveKit = (e: ExerciceMoveKit) => (enAnglais() ? e.e : e.n);

/** Muscles principaux en orange, secondaires en orange pâle. */
export function couleursMoveKit(e: ExerciceMoveKit): Partial<Record<Muscle, string>> {
  const c: Partial<Record<Muscle, string>> = {};
  for (const m of e.q) c[m] = mix(colors.pink, 45, colors.border2);
  for (const m of e.p) c[m] = colors.pink;
  return c;
}

/** Fiche d'un exercice de la base MoveKit : muscles sur les silhouettes, niveau, matériel, description, « Noter mes séries ». */
export function MoveKitSheet({ id, onClose }: { id: string | null; onClose: () => void }) {
  const e = id ? moveKit(id) : undefined;
  const en = enAnglais();
  return (
    <Sheet
      visible={!!e}
      onClose={onClose}
      pied={
        e ? (
          <Button
            label="Noter mes séries"
            icon="edit"
            style={styles.bouton}
            onPress={() => {
              onClose();
              router.push({ pathname: '/ajouter', params: { exo: 'mk:' + e.s } });
            }}
          />
        ) : null
      }
    >
      {e ? (
        <View style={styles.corps}>
          <Text weight="bold" style={styles.titre}>
            {nomMoveKit(e)}
          </Text>
          <View style={styles.pastilles}>
            <Pastille texte={NIVEAU_MOVEKIT[e.l - 1]} />
            {(en ? e.me : e.m).map((m) => (
              <Pastille key={m} texte={m} />
            ))}
            {e.u ? <Pastille texte="Un côté à la fois" /> : null}
          </View>
          <View style={styles.silhouettes}>
            <CarteMuscles vue="face" entrees={[]} largeur={120} couleurs={couleursMoveKit(e)} />
            <CarteMuscles vue="dos" entrees={[]} largeur={120} couleurs={couleursMoveKit(e)} />
          </View>
          {e.p.length ? <Ligne libelle="Muscles principaux" valeur={e.p.map((m) => NOM_MUSCLE[m]).join(', ')} couleur={colors.pink} /> : null}
          {e.q.length ? <Ligne libelle="Muscles secondaires" valeur={e.q.map((m) => NOM_MUSCLE[m]).join(', ')} couleur={mix(colors.pink, 45, colors.border2)} /> : null}
          {!en && e.d ? (
            <View style={styles.bloc}>
              <Text variant="label">Le mouvement</Text>
              <Text style={styles.texte}>{e.d}</Text>
            </View>
          ) : null}
          <Text style={styles.attribution}>{MOVEKIT_ATTRIBUTION}</Text>
        </View>
      ) : null}
    </Sheet>
  );
}

function Pastille({ texte }: { texte: string }) {
  return (
    <View style={styles.pastille}>
      <Text style={styles.pastilleTxt}>{texte}</Text>
    </View>
  );
}

function Ligne({ libelle, valeur, couleur }: { libelle: string; valeur: string; couleur: string }) {
  return (
    <View style={styles.ligne}>
      <View style={[styles.point, { backgroundColor: couleur }]} />
      <View style={styles.flex}>
        <Text style={styles.libelle}>{libelle}</Text>
        <Text weight="semibold" style={styles.valeur}>
          {valeur}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  corps: { gap: 14 },
  titre: { fontSize: 22, lineHeight: 28 },
  pastilles: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pastille: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99, backgroundColor: colors.surface2 },
  pastilleTxt: { fontSize: 12, lineHeight: 16, color: colors.textSecondary },
  silhouettes: { flexDirection: 'row', justifyContent: 'center', gap: 24, paddingVertical: 6 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, backgroundColor: colors.surface },
  point: { width: 10, height: 10, borderRadius: 5 },
  flex: { flex: 1, minWidth: 0 },
  libelle: { fontSize: 12, lineHeight: 16, color: colors.textSecondary },
  valeur: { fontSize: 15, lineHeight: 20 },
  bloc: { gap: 6 },
  texte: { fontSize: 15, lineHeight: 22, color: colors.text },
  attribution: { fontSize: 11, lineHeight: 15, color: colors.textSecondary },
  bouton: { marginTop: 12 },
});
