/**
 * Défi « 100 squats » (28 déc. 2026, demandé par l'utilisateur : une grosse mise à jour, dans la suite de la pub TikTok
 * « 100 squats par jour, 90 jours »). 90 jours, deux rythmes : 100 dès le premier jour, ou progressif (30, puis +10 par
 * semaine jusqu'à 100). Les reps viennent du coach caméra ou sont ajoutées à la main. Fonctions pures, sans `@/data`.
 */
import { enAnglaisLib } from './langue';
import { LIEN_APP } from './declic';

export const JOURS_DEFI = 90;
export type RythmeDefi = 'cent' | 'progressif';

export type Defi = {
  /** Premier jour (AAAA-MM-JJ, heure locale). */
  debut: string;
  rythme: RythmeDefi;
  /** Squats faits par jour (AAAA-MM-JJ). */
  jours: Record<string, number>;
};

const jourISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Minuit UTC du jour écrit : les écarts de jours ne dépendent pas du changement d'heure. */
const utc = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));

export const nouveauDefi = (rythme: RythmeDefi, now: Date = new Date()): Defi => ({ debut: jourISO(now), rythme, jours: {} });

/** Numéro du jour du défi (1 le premier jour), sans plafond : 91 et plus = défi terminé. */
export const numeroJour = (d: Defi, now: Date = new Date()) => Math.max(1, Math.round((utc(jourISO(now)) - utc(d.debut)) / 864e5) + 1);

/** Date (AAAA-MM-JJ) du jour n du défi. */
export const dateDuJour = (d: Defi, n: number) => new Date(utc(d.debut) + (n - 1) * 864e5).toISOString().slice(0, 10);

/** Objectif du jour n : 100, ou 30 la 1re semaine puis +10 par semaine. */
export const cibleJour = (rythme: RythmeDefi, n: number) => (rythme === 'cent' ? 100 : Math.min(100, 30 + Math.floor((n - 1) / 7) * 10));

export const totalPrevu = (rythme: RythmeDefi) => Array.from({ length: JOURS_DEFI }, (_, i) => cibleJour(rythme, i + 1)).reduce((a, b) => a + b, 0);

export const squatsDuJour = (d: Defi, now: Date = new Date()) => d.jours[jourISO(now)] ?? 0;

export function jourReussi(d: Defi, n: number): boolean {
  return (d.jours[dateDuJour(d, n)] ?? 0) >= cibleJour(d.rythme, n);
}

/** Ajoute des squats aujourd'hui ; `vientDeReussir` : l'objectif du jour est atteint grâce à cet ajout. */
export function ajouterSquats(d: Defi, reps: number, now: Date = new Date()): { defi: Defi; vientDeReussir: boolean } {
  const n = numeroJour(d, now);
  if (reps <= 0 || n > JOURS_DEFI) return { defi: d, vientDeReussir: false };
  const k = jourISO(now);
  const avant = d.jours[k] ?? 0;
  const apres = Math.min(1000, avant + Math.round(reps));
  const cible = cibleJour(d.rythme, n);
  return { defi: { ...d, jours: { ...d.jours, [k]: apres } }, vientDeReussir: avant < cible && apres >= cible };
}

export type BilanDefi = { jour: number; fini: boolean; reussis: number; total: number; serie: number; cible: number; fait: number };

export function bilanDefi(d: Defi, now: Date = new Date()): BilanDefi {
  const n = numeroJour(d, now);
  const jour = Math.min(JOURS_DEFI, n);
  let reussis = 0;
  for (let i = 1; i <= jour; i++) if (jourReussi(d, i)) reussis++;
  // Série : jours réussis d'affilée ; aujourd'hui pas encore fait ne la casse pas.
  let serie = 0;
  for (let i = n > JOURS_DEFI || jourReussi(d, jour) ? jour : jour - 1; i >= 1 && jourReussi(d, i); i--) serie++;
  return {
    jour,
    fini: n > JOURS_DEFI,
    reussis,
    total: Object.values(d.jours).reduce((a, b) => a + b, 0),
    serie,
    cible: cibleJour(d.rythme, jour),
    fait: n > JOURS_DEFI ? 0 : squatsDuJour(d, now),
  };
}

/** Message partagé : le vrai avancement, et le lien de l'app. */
export function messageDefiSquats(b: BilanDefi): string {
  if (enAnglaisLib())
    return [`Day ${b.jour}/${JOURS_DEFI} of my 100-squat challenge 🔥 ${b.total.toLocaleString('en-US')} squats done.`, 'Your phone counts them with the camera. Start with me?', LIEN_APP].join('\n');
  return [`Jour ${b.jour}/${JOURS_DEFI} de mon défi 100 squats 🔥 ${b.total.toLocaleString('fr-CA')} squats au compteur.`, 'Ton téléphone les compte avec la caméra. Tu commences avec moi ?', LIEN_APP].join('\n');
}
