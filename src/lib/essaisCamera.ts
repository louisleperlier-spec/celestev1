/**
 * Coach caméra en version gratuite (28 déc. 2026) : 3 utilisations offertes, puis NÉA Plus. Une utilisation compte seulement si
 * au moins une rep a été comptée. Le test de l'onboarding ne compte pas. Fonctions pures.
 */
export const ESSAIS_CAMERA = 3;
export const essaisRestants = (utilises: number | undefined) => Math.max(0, ESSAIS_CAMERA - (utilises ?? 0));
export const cameraOuverte = (utilises: number | undefined, plus: boolean) => plus || essaisRestants(utilises) > 0;
/** Score de forme du test caméra : part des reps sans correction (les reps incomplètes comptent comme à corriger). */
export function scoreForme(s: { reps: number; propres: number; partielles: number }): number {
  const total = s.reps + s.partielles;
  return total ? Math.round((s.propres / total) * 100) : 0;
}
