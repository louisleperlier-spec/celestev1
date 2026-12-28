/**
 * Notifications : réglages, rappels en attente, et les notifications dues à un instant donné.
 * Portage fidèle du prototype (`S.nset`, `schedulePost`, `notifTick`, `notify`).
 */
import { dec } from './charges';
import type { Premium } from './premium';
import { dayKey } from './xp';
import { baseHrv, conseilNuit, hm, lastNight, sleepScore, type MesureVFC, type Nuit } from './sommeil';

import type { ExpressionMascotte, NiveauEnrage } from './enrage';

export type ReglagesNotifs = {
  /** VFC post-entraînement */
  post: boolean;
  /** Délai après la séance, en minutes (0,1 = 6 s pour tester). */
  delay: number;
  /** Bilan de la nuit à l'heure du réveil. */
  sleep: boolean;
  wake: string;
  /** Rappel du coucher. */
  bed: boolean;
  bedT: string;
  /** Message de motivation du jour (absent des anciens réglages = activé) et son heure. */
  motiv?: boolean;
  motivT?: string;
  /** Bilan du cœur le matin + conseil pour améliorer ton rythme (absent = activé). */
  coeur?: boolean;
  /** « On bouge ensemble ? » à 18 h les jours de séance (absent = activé). */
  seance?: boolean;
  /** Mode « Axel Enragé » (absent = désactivé) et son niveau (lib/enrage.ts). */
  enrage?: boolean;
  enrageNiv?: NiveauEnrage;
};

export const REGLAGES_DEFAUT: ReglagesNotifs = { post: true, delay: 10, sleep: true, wake: '07:30', bed: true, bedT: '22:30', motiv: true, motivT: '08:00', coeur: true, seance: true };

/** Délais proposés (select du prototype). */
export const DELAIS: readonly (readonly [number, string])[] = [
  [0.1, '6 s (test)'],
  [5, '5 min'],
  [10, '10 min'],
  [30, '30 min'],
  [60, '1 h'],
];

/** Où mène la notification : mesure VFC, sommeil, saisie de la nuit, liste. */
/** `activite` : récap d'une séance ou d'une sortie terminée sur l'Apple Watch (`lien` = date de fin du journal). */
export type ActionNotif = 'hrv' | 'sleep' | 'sleepadd' | 'notifs' | 'activite' | 'sortie' | 'accueil' | 'seance' | 'sport' | 'defi';

/**
 * Alertes santé posées par l'iPhone même app fermée (hors prototype, demandées par l'utilisateur) :
 * VFC et fatigue (au plus toutes les heures), rappels d'eau, vélo et dépense du jour, objectif de pas.
 */
export type AlertesSante = { vfc: boolean; eau: boolean; velo: boolean; pas: boolean };
export const ALERTES_DEFAUT: AlertesSante = { vfc: true, eau: true, velo: true, pas: true };
/** Objectif de pas des alertes et du widget Pas. */
export const OBJECTIF_PAS = 10000;

export type Notif = {
  id: string;
  d: string;
  read: boolean;
  type: 'post' | 'sleep' | 'bed' | 'trial' | 'activite' | 'motivation' | 'coeur';
  icon: 'wave' | 'moon' | 'star' | 'bike' | 'run' | 'dumb' | 'rando' | 'heart' | 'flame';
  col: string;
  act: ActionNotif;
  title: string;
  body: string;
  /** Activité à ouvrir (date de fin du journal). */
  lien?: string;
  /** Mascotte à la place de l'icône (Axel Enragé). */
  masc?: ExpressionMascotte;
};

export type NouvelleNotif = Omit<Notif, 'id' | 'd' | 'read'>;

/** Rappel en attente (S.pending) : VFC post-entraînement, ou veille de la fin de l'essai NÉA Plus. */
export type EnAttente = { at: number; type: 'post'; kind: 'muscu' | 'velo' | 'course' | 'rando'; endHrv: number | null } | { at: number; type: 'trial' };

/** Couleurs des pastilles (.nic) reprises du prototype. */
export const COULEURS_NOTIF = { post: '#FF6B1A', sleep: '#6b7cff', bed: '#8a5cff', trial: '#ffb000', coeur: '#FF5C6C' } as const;

/** « Ton essai se termine demain » (obligatoire), envoyé seulement si le renouvellement est actif. */
export function notifEssai(p: Premium | null): NouvelleNotif | null {
  if (!p || !p.renew) return null;
  return {
    type: 'trial',
    icon: 'star',
    col: COULEURS_NOTIF.trial,
    act: 'notifs',
    title: 'Ton essai se termine demain',
    // Sans prix (il dépend du pays) ; Apple demande d'annuler au moins 24 h avant la fin.
    body: "Ton abonnement NÉA Plus annuel commence ensuite. Tu ne veux pas continuer ? Annule-le aujourd'hui dans le Profil, tu ne paieras rien.",
  };
}

/** Rappel VFC à programmer après une séance ou une sortie (schedulePost), ou rien si désactivé. */
export function rappelPost(n: ReglagesNotifs, kind: 'muscu' | 'velo' | 'course' | 'rando', endHrv: number | null, now = Date.now()): EnAttente | null {
  return n.post ? { at: now + n.delay * 60000, type: 'post', kind, endHrv } : null;
}

/** Notification « VFC post-entraînement ». */
export function notifPost(p: Extract<EnAttente, { type: 'post' }>, n: ReglagesNotifs, base: number): NouvelleNotif {
  const d = p.endHrv ? Math.round(((p.endHrv - base) / base) * 100) : null;
  return {
    type: 'post',
    icon: 'wave',
    col: COULEURS_NOTIF.post,
    act: 'hrv',
    title: 'VFC post-entraînement',
    body: `${p.kind === 'velo' ? 'Sortie vélo' : p.kind === 'course' ? 'Course' : p.kind === 'rando' ? 'Randonnée' : 'Séance'} terminée il y a ${n.delay} min.${p.endHrv ? ` VFC de fin : ${p.endHrv} ms (${d! >= 0 ? '+' : ''}${d} % vs ta moyenne).` : ''} Mesure ta récupération en 1 minute.`,
  };
}

/** Bilan de la nuit (avec une nuit notée) ou invitation à la noter. */
export function notifNuit(nuit: Nuit | null, sc: number | null): NouvelleNotif {
  return nuit && sc != null
    ? {
        type: 'sleep',
        icon: 'moon',
        col: COULEURS_NOTIF.sleep,
        act: 'sleep',
        title: 'Bilan de ta nuit',
        body: `${dec(nuit.h)} h de sommeil${nuit.hrv ? `, VFC nocturne ${nuit.hrv} ms` : ''}. Score de récupération ${sc}/100 : ${conseilNuit(sc).toLowerCase()}.`,
      }
    : {
        type: 'sleep',
        icon: 'moon',
        col: COULEURS_NOTIF.sleep,
        act: 'sleepadd',
        title: 'Comment as-tu dormi ?',
        body: 'Note ta nuit et ta VFC nocturne pour que ton coach adapte ta séance du jour.',
      };
}

/** Rappel du coucher : durée de sommeil jusqu'au réveil. */
export function notifCoucher(n: ReglagesNotifs): NouvelleNotif {
  const mins = (hm(n.wake) + 1440 - hm(n.bedT)) % 1440;
  return {
    type: 'bed',
    icon: 'moon',
    col: COULEURS_NOTIF.bed,
    act: 'sleep',
    title: "C'est l'heure de te coucher",
    body: `Au lit maintenant, tu dormiras ${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')} avant ton réveil de ${n.wake.replace(':', ' h ')}. Écrans off, ta VFC te remerciera.`,
  };
}

export type EtatNotifs = {
  nset: ReglagesNotifs;
  pending: EnAttente[];
  lastWake: string | null;
  lastBed: string | null;
  nights: readonly Nuit[];
  hrvChecks: readonly MesureVFC[];
  premium?: Premium | null;
};

/**
 * Notifications dues maintenant (notifTick) : rappels VFC arrivés à échéance, bilan de nuit dans les 4 h après le réveil,
 * rappel du coucher dans les 2 h après l'heure choisie, une fois par jour chacun.
 */
export function notifsDues(e: EtatNotifs, now: Date = new Date()) {
  const t = +now;
  const out: NouvelleNotif[] = [];
  const base = baseHrv(e.nights, e.hrvChecks);
  const dues = e.pending.filter((p) => p.at <= t);
  dues.forEach((p) => {
    if (p.type === 'trial') {
      const t = notifEssai(e.premium ?? null);
      if (t) out.push(t);
    } else out.push(notifPost(p, e.nset, base));
  });
  const pending = e.pending.filter((p) => p.at > t);
  const today = dayKey(now);
  const m = now.getHours() * 60 + now.getMinutes();
  let { lastWake, lastBed } = e;
  if (e.nset.sleep && lastWake !== today && m >= hm(e.nset.wake) && m < hm(e.nset.wake) + 240) {
    lastWake = today;
    const n = lastNight(e.nights, now);
    out.push(notifNuit(n, sleepScore(n, base)));
  }
  if (e.nset.bed && lastBed !== today && m >= hm(e.nset.bedT) && m < hm(e.nset.bedT) + 120) {
    lastBed = today;
    out.push(notifCoucher(e.nset));
  }
  return { notifs: out, pending, lastWake, lastBed };
}
