/**
 * Prix affichés (28 déc. 2026) : ceux que l'App Store renvoie pour le pays de la personne. Avant, le paywall écrivait partout les
 * prix canadiens (« 59,99 $ CA »), même aux États-Unis ou en France. Sans l'App Store (navigateur, Expo Go) : prix du Canada.
 * Fonctions pures, sans `@/data`.
 */
import { localeDates } from './langue';
import type { OffreId } from './premium';

export type PrixOffre = { montant: number; texte: string; devise: string; /** Offre de sortie : prix des années suivantes. */ apres?: { montant: number; texte: string } };
export type PrixPaywall = Record<OffreId, PrixOffre>;

export function formater(montant: number, devise: string): string {
  try {
    return new Intl.NumberFormat(localeDates(), { style: 'currency', currency: devise }).format(montant);
  } catch {
    return `${montant.toFixed(2)} ${devise}`;
  }
}

const cad = (montant: number): PrixOffre => ({ montant, texte: formater(montant, 'CAD'), devise: 'CAD' });
export const prixCanada = (): PrixPaywall => ({ an: cad(59.99), mois: cad(12.99), an39: { ...cad(39.99), apres: { montant: 59.99, texte: formater(59.99, 'CAD') } } });

/** Économie de l'annuel par rapport à 12 mois au mensuel, en %. */
export const economie = (p: PrixPaywall) => Math.max(0, Math.round((1 - p.an.montant / (p.mois.montant * 12)) * 100));
/** Baisse de la 1re année de l'offre de sortie, en %. */
export const baisseSortie = (p: PrixPaywall) => (p.an39.apres ? Math.max(0, Math.round((1 - p.an39.montant / p.an39.apres.montant) * 100)) : 0);
/** Arrondi au centime supérieur : on n'annonce jamais moins que le vrai prix. */
export const ramene = (p: PrixOffre, parts: number) => formater(Math.ceil((p.montant / parts) * 100) / 100, p.devise);
