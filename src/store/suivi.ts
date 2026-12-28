/**
 * Mesure du parcours (28 déc. 2026) : où les gens s'arrêtent entre l'ouverture et l'abonnement. ÉTEINTE tant que
 * `EXPO_PUBLIC_POSTHOG_KEY` n'est pas fournie : rien n'est envoyé. Avant de l'allumer : ajouter « Données d'utilisation »
 * à App Privacy (App Store Connect) et à la politique de confidentialité (`data/legal.ts`).
 * Jamais de prénom, d'email, de poids, d'âge ni de donnée de santé : seulement un identifiant au hasard et le nom de l'étape.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const CLE = process.env.EXPO_PUBLIC_POSTHOG_KEY ?? '';
const HOTE = process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';

export type Etape =
  | 'onboarding_pret'
  | 'test_camera_vu'
  | 'test_camera_fait'
  | 'test_camera_passe'
  | 'paywall_vu'
  | 'paywall_ferme'
  | 'offre_sortie_vue'
  | 'achat_ok'
  | 'achat_annule'
  | 'achat_erreur'
  | 'defi_commence'
  | 'defi_jour_reussi';

let id: Promise<string> | null = null;
const identifiant = () =>
  (id ??= AsyncStorage.getItem('nea-suivi-id').then(async (v) => {
    if (v) return v;
    const n = 'a' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    await AsyncStorage.setItem('nea-suivi-id', n);
    return n;
  }));

export function suivreEtape(etape: Etape, props: Record<string, string | number | boolean> = {}) {
  if (!CLE) return;
  void identifiant()
    .then((distinct_id) =>
      fetch(`${HOTE}/i/v0/e/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: CLE, event: etape, distinct_id, properties: { ...props, $process_person_profile: false, $geoip_disable: true } }),
      }),
    )
    .catch(() => undefined);
}
