import { router } from 'expo-router';

/** D'où vient la personne : le paywall reprend ce qu'elle était en train de faire. */
export type OriginePlus = 'onboarding' | 'camera' | 'defi' | 'seance' | 'coach' | 'programme';

/** Ouvre le paywall NÉA Plus (paywall du prototype). */
export const ouvrirPlus = (de?: OriginePlus) => router.push(de ? { pathname: '/plus', params: { de } } : '/plus');
