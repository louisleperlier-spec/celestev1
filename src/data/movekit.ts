/**
 * Base d'exercices ouverte de MoveKit (697 exercices), importée par `scripts/movekit-importer.py` dans `movekit.json`.
 * Données sous licence CC BY 4.0, attribution « MoveKit, https://movekit.com » ; descriptions françaises adaptées au
 * tutoiement. Les vidéos et images de MoveKit ne sont pas reprises (filigranées, réservées au développement) : la fiche
 * montre les muscles sur les silhouettes de « Ton corps ».
 * Les exercices MoveKit ont l'identifiant `mk:<slug>` dans le journal, pour ne pas se mêler aux 50 exercices de NÉA.
 */
import type { Muscle } from '@/lib/corps';

import brut from './movekit.json';

export type ExerciceMoveKit = {
  /** slug MoveKit */
  s: string;
  /** nom français */
  n: string;
  /** nom anglais */
  e: string;
  /** autres noms français */
  a: string[];
  /** description française (tutoiement) */
  d: string;
  /** muscles principaux et secondaires (muscles de « Ton corps ») */
  p: Muscle[];
  q: Muscle[];
  /** matériel en français et en anglais */
  m: string[];
  me: string[];
  /** type de mouvement */
  x: string[];
  /** niveau 1 débutant, 2 intermédiaire, 3 avancé */
  l: 1 | 2 | 3;
  met: number | null;
  /** 1 = polyarticulaire */
  c: 0 | 1;
  /** 1 = un côté à la fois */
  u: 0 | 1;
};

export const MOVEKIT = (brut as { exercices: ExerciceMoveKit[] }).exercices;
export const MOVEKIT_ATTRIBUTION = 'Exercices : MoveKit (movekit.com), licence CC BY 4.0. Descriptions adaptées au tutoiement.';

export const PREFIXE_MOVEKIT = 'mk:';
export const estMoveKit = (id: string) => id.startsWith(PREFIXE_MOVEKIT);
export const idMoveKit = (slug: string): `mk:${string}` => `mk:${slug}`;

const PAR_SLUG = new Map(MOVEKIT.map((e) => [e.s, e]));
/** Exercice MoveKit d'un slug ou d'un identifiant `mk:<slug>`. */
export const moveKit = (id: string) => PAR_SLUG.get(estMoveKit(id) ? id.slice(PREFIXE_MOVEKIT.length) : id);

/** Charge d'un exercice MoveKit sur chaque muscle (pour « Ton corps ») : muscles principaux 1, secondaires 0,5. */
export function poidsMoveKit(id: string): Partial<Record<Muscle, number>> | undefined {
  const e = moveKit(id);
  if (!e || !e.p.length) return undefined;
  const w: Partial<Record<Muscle, number>> = {};
  for (const m of e.q) w[m] = 0.5;
  for (const m of e.p) w[m] = 1;
  return w;
}

/** Groupe des filtres de la bibliothèque (Pecs, Dos…) d'après le muscle principal ou le type de mouvement. */
export function groupeMoveKit(e: ExerciceMoveKit): 'pecs' | 'dos' | 'epaules' | 'bras' | 'jambes' | 'abdos' | 'cardio' | null {
  if (e.me.length && e.x.includes('Cardio')) return 'cardio';
  const m = e.p[0];
  if (!m) return null;
  if (m === 'chest') return 'pecs';
  if (m === 'lats' || m === 'upperBack' || m === 'traps' || m === 'lowerBack') return 'dos';
  if (m === 'shoulders') return 'epaules';
  if (m === 'biceps' || m === 'triceps' || m === 'forearms') return 'bras';
  if (m === 'abs') return 'abdos';
  return 'jambes';
}

export const NIVEAU_MOVEKIT = ['Débutant', 'Intermédiaire', 'Avancé'] as const;
