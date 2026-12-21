import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CarteMuscles } from '@/components/app/CarteMuscles';
import { MascotteVide } from '@/components/app/Mascotte';
import { couleursMoveKit, MoveKitSheet, nomMoveKit } from '@/components/app/MoveKitSheet';
import { Button, Icon, Text } from '@/components/ui';
import { groupeMoveKit, idMoveKit, MOVEKIT, MOVEKIT_ATTRIBUTION, NIVEAU_MOVEKIT, type ExerciceMoveKit } from '@/data/movekit';
import { NOM_MUSCLE } from '@/lib/corps';
import { catalogueStyles as cs, Chip, EnTetePage, ExerciceLigne, FILTRES_GROUPES, filtrerGroupe, normaliser, Recherche, sousTitreExo, type FiltreGroupe } from '@/components/app/Catalogue';
import { ExerciceSheet } from '@/components/app/ExerciceSheet';
import { Row, RowText, rowStyles } from '@/components/app/Rows';
import { EXERCICES, GROUPES, MATERIEL } from '@/data';
import type { ExerciceId } from '@/data/types';
import { colors } from '@/theme';
import { enAnglais, t } from '@/i18n';

const PAS = 40;

/** Texte de recherche d'un exercice MoveKit : noms français et anglais, autres noms, muscles, matériel. */
const texteMoveKit = (e: ExerciceMoveKit) => normaliser([e.n, e.e, ...e.a, ...e.p.map((m) => NOM_MUSCLE[m]), ...e.m].join(' '));

/**
 * Bibliothèque : les 50 exercices de NÉA (illustrés, démo guidée), puis « Plus d'exercices », les 697 de la base ouverte MoveKit
 * (CC BY 4.0, muscles sur les silhouettes), avec la même recherche et les mêmes groupes.
 */
export default function Exercices() {
  const [f, setF] = useState<FiltreGroupe>('Tous');
  const [q, setQ] = useState('');
  const [exo, setExo] = useState<ExerciceId | null>(null);
  const [mk, setMk] = useState<string | null>(null);
  const [nb, setNb] = useState(PAS);

  const k = normaliser(q.trim());
  const liste = EXERCICES.filter((e) => filtrerGroupe(f, e.groupe) && (!k || normaliser(e.nom + ' ' + e.muscles + ' ' + GROUPES[e.groupe]).includes(k)));
  const autres = MOVEKIT.filter((e) => {
    const g = groupeMoveKit(e);
    return (f === 'Tous' || g === f) && (!k || texteMoveKit(e).includes(k));
  });
  const choisir = (v: FiltreGroupe) => {
    setF(v);
    setNb(PAS);
  };
  const chercher = (v: string) => {
    setQ(v);
    setNb(PAS);
  };

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <EnTetePage titre="Exercices" sous={`${EXERCICES.length + MOVEKIT.length} exercices`} />
      <Recherche value={q} onChange={chercher} placeholder={t("Rechercher un exercice ou un muscle")} />
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[cs.filters, styles.filtres]}>
          {FILTRES_GROUPES.map(([key, l]) => (
            <Chip key={key} label={l} on={f === key} onPress={() => choisir(key)} />
          ))}
        </ScrollView>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
        <View style={rowStyles.list}>
          {liste.map((e) => (
            <ExerciceLigne key={e.id} e={e} sous={sousTitreExo(e, MATERIEL[e.materiel])} onPress={() => setExo(e.id)} />
          ))}
          {!liste.length && !autres.length && <MascotteVide texte="Aucun exercice trouvé. Essaie un autre mot !" expression="fatigue" />}
        </View>
        {autres.length ? (
          <View style={styles.section}>
            <Text weight="semibold" style={styles.titreSection}>
              {"Plus d'exercices"}
            </Text>
            <Text style={styles.sousSection}>{autres.length} exercices de la base MoveKit, avec les muscles travaillés</Text>
            <View style={rowStyles.list}>
              {autres.slice(0, nb).map((e) => (
                <LigneMoveKit key={e.s} e={e} onPress={() => setMk(idMoveKit(e.s))} />
              ))}
            </View>
            {autres.length > nb ? <Button variant="secondary" small label={`Afficher plus (${autres.length - nb})`} onPress={() => setNb(nb + PAS)} style={styles.plus} /> : null}
            <Text style={styles.attribution}>{MOVEKIT_ATTRIBUTION}</Text>
          </View>
        ) : null}
      </ScrollView>
      <ExerciceSheet id={exo} onClose={() => setExo(null)} />
      <MoveKitSheet id={mk} onClose={() => setMk(null)} />
    </SafeAreaView>
  );
}

function LigneMoveKit({ e, onPress }: { e: ExerciceMoveKit; onPress: () => void }) {
  const muscles = e.p.map((m) => NOM_MUSCLE[m]).join(', ');
  const materiel = (enAnglais() ? e.me : e.m)[0];
  return (
    <Row onPress={onPress} accessibilityLabel={nomMoveKit(e)}>
      <View style={styles.vignette}>
        <CarteMuscles vue={e.p.some((m) => DOS.has(m)) ? 'dos' : 'face'} entrees={[]} largeur={24} couleurs={couleursMoveKit(e)} />
      </View>
      <RowText title={nomMoveKit(e)} sub={[muscles, materiel, NIVEAU_MOVEKIT[e.l - 1]].filter(Boolean).join(' • ')} />
      <Icon name="right" color={colors.textSecondary} />
    </Row>
  );
}

/** Muscles mieux vus de dos (vignette de la liste). */
const DOS = new Set(['traps', 'upperBack', 'lats', 'lowerBack', 'glutes', 'hamstrings', 'calves', 'triceps']);

const styles = StyleSheet.create({
  vignette: { width: 56, height: 56, borderRadius: 12, backgroundColor: colors.surface2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  section: { marginTop: 28, gap: 6 },
  titreSection: { fontSize: 17, lineHeight: 22, paddingHorizontal: 20 },
  sousSection: { fontSize: 13, lineHeight: 18, color: colors.textSecondary, paddingHorizontal: 20, marginBottom: 6 },
  plus: { alignSelf: 'center', marginTop: 12 },
  attribution: { fontSize: 11, lineHeight: 15, color: colors.textSecondary, paddingHorizontal: 20, marginTop: 14, textAlign: 'center' },
  root: { flex: 1, backgroundColor: colors.bg },
  filtres: { paddingTop: 12 },
  scroll: { paddingBottom: 30 },
});
