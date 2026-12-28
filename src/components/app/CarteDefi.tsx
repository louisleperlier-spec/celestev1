import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Appui, Icon, Text } from '@/components/ui';
import { bilanDefi, JOURS_DEFI } from '@/lib/defi';
import { useProfil } from '@/store/profil';
import { colors } from '@/theme';

/** Carte du Défi 100 squats sur l'Accueil : l'inviter à commencer, ou ce qu'il reste à faire aujourd'hui. */
export function CarteDefi() {
  const d = useProfil((s) => s.defi);
  const b = d ? bilanDefi(d) : null;
  const part = b ? Math.min(1, b.fait / b.cible) : 0;
  const ok = !!b && (b.fini || b.fait >= b.cible);
  return (
    <Appui accessibilityRole="button" onPress={() => router.push('/defi')} style={styles.carte}>
      <View style={styles.ligne}>
        <View style={styles.flex}>
          <Text variant="label">{b ? (b.fini ? 'Défi terminé' : `Jour ${b.jour} sur ${JOURS_DEFI}`) : '90 jours'}</Text>
          <Text weight="bold" style={styles.titre}>
            Défi 100 squats
          </Text>
          <Text style={styles.sous}>
            {!b
              ? 'La caméra compte pour toi. Prêt à commencer ?'
              : b.fini
                ? `${b.reussis} jours réussis, ${b.total} squats en tout.`
                : ok
                  ? 'C’est fait pour aujourd’hui. À demain.'
                  : `Encore ${b.cible - b.fait} squats aujourd’hui.`}
          </Text>
        </View>
        <View style={[styles.rond, ok && styles.rondOk]}>
          <Icon name={ok ? 'check' : b ? 'camera' : 'right'} size={20} color={colors.onPrimary} strokeWidth={2.4} />
        </View>
      </View>
      {b && !b.fini && (
        <View style={styles.rail}>
          <View style={[styles.plein, { width: `${Math.round(part * 100)}%` }, ok && styles.pleinOk]} />
        </View>
      )}
    </Appui>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0, gap: 3 },
  carte: { padding: 18, borderRadius: 18, backgroundColor: colors.surface, gap: 14 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  titre: { fontSize: 21, lineHeight: 26, letterSpacing: -0.36 },
  sous: { fontSize: 14, lineHeight: 19, color: colors.textSecondary },
  rond: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  rondOk: { backgroundColor: colors.good },
  rail: { height: 6, borderRadius: 3, backgroundColor: colors.border2, overflow: 'hidden' },
  plein: { height: '100%', borderRadius: 3, backgroundColor: colors.pink },
  pleinOk: { backgroundColor: colors.good },
});
