// Généré depuis NEA-donnees-et-images.zip (identique aux constantes du prototype `prototype/nea-app.html`).
// Ne pas modifier à la main : corriger la source puis régénérer.

import type { ExpressionMascotte } from '@/lib/enrage';
import type { ImageSourcePropType } from 'react-native';

import { AXEL_COMPLET, AXEL_EXERCICE_IMAGES } from './exercicesAxel';
import type { CoachId, ExerciceId } from './types';

/** Anciennes illustrations (`assets/exercices/<id>.webp`) : repli tant que l'image Axel Sport de l'exercice n'existe pas. */
const ANCIENNES_IMAGES: Readonly<Record<ExerciceId, ImageSourcePropType>> = {
  developpe_couche_halteres: require('@/assets/exercices/developpe_couche_halteres.webp'),
  developpe_incline_halteres: require('@/assets/exercices/developpe_incline_halteres.webp'),
  developpe_couche_barre: require('@/assets/exercices/developpe_couche_barre.webp'),
  ecarte_halteres: require('@/assets/exercices/ecarte_halteres.webp'),
  pompes: require('@/assets/exercices/pompes.webp'),
  pompes_inclinees: require('@/assets/exercices/pompes_inclinees.webp'),
  dips: require('@/assets/exercices/dips.webp'),
  presse_pectoraux: require('@/assets/exercices/presse_pectoraux.webp'),
  rowing_un_bras: require('@/assets/exercices/rowing_un_bras.webp'),
  rowing_barre: require('@/assets/exercices/rowing_barre.webp'),
  tirage_vertical: require('@/assets/exercices/tirage_vertical.webp'),
  tirage_horizontal: require('@/assets/exercices/tirage_horizontal.webp'),
  tractions: require('@/assets/exercices/tractions.webp'),
  tractions_assistees: require('@/assets/exercices/tractions_assistees.webp'),
  face_pull: require('@/assets/exercices/face_pull.webp'),
  souleve_terre: require('@/assets/exercices/souleve_terre.webp'),
  developpe_epaules: require('@/assets/exercices/developpe_epaules.webp'),
  elevations_laterales: require('@/assets/exercices/elevations_laterales.webp'),
  elevations_frontales: require('@/assets/exercices/elevations_frontales.webp'),
  oiseau_halteres: require('@/assets/exercices/oiseau_halteres.webp'),
  presse_epaules: require('@/assets/exercices/presse_epaules.webp'),
  curl_biceps: require('@/assets/exercices/curl_biceps.webp'),
  curl_marteau: require('@/assets/exercices/curl_marteau.webp'),
  curl_pupitre: require('@/assets/exercices/curl_pupitre.webp'),
  curl_poulie: require('@/assets/exercices/curl_poulie.webp'),
  extension_triceps_poulie: require('@/assets/exercices/extension_triceps_poulie.webp'),
  extension_triceps_tete: require('@/assets/exercices/extension_triceps_tete.webp'),
  extension_triceps_couche: require('@/assets/exercices/extension_triceps_couche.webp'),
  squat_barre: require('@/assets/exercices/squat_barre.webp'),
  goblet_squat: require('@/assets/exercices/goblet_squat.webp'),
  squat_poids_corps: require('@/assets/exercices/squat_poids_corps.webp'),
  fentes_arriere: require('@/assets/exercices/fentes_arriere.webp'),
  fentes_marche: require('@/assets/exercices/fentes_marche.webp'),
  squat_bulgare: require('@/assets/exercices/squat_bulgare.webp'),
  step_up: require('@/assets/exercices/step_up.webp'),
  presse_cuisses: require('@/assets/exercices/presse_cuisses.webp'),
  leg_extension: require('@/assets/exercices/leg_extension.webp'),
  leg_curl: require('@/assets/exercices/leg_curl.webp'),
  souleve_roumain: require('@/assets/exercices/souleve_roumain.webp'),
  hip_thrust: require('@/assets/exercices/hip_thrust.webp'),
  pont_fessier: require('@/assets/exercices/pont_fessier.webp'),
  mollets_debout: require('@/assets/exercices/mollets_debout.webp'),
  planche: require('@/assets/exercices/planche.webp'),
  planche_laterale: require('@/assets/exercices/planche_laterale.webp'),
  dead_bug: require('@/assets/exercices/dead_bug.webp'),
  bird_dog: require('@/assets/exercices/bird_dog.webp'),
  crunch: require('@/assets/exercices/crunch.webp'),
  releve_genoux: require('@/assets/exercices/releve_genoux.webp'),
  mountain_climbers: require('@/assets/exercices/mountain_climbers.webp'),
  velo_stationnaire: require('@/assets/exercices/velo_stationnaire.webp'),
};

/** Illustration de chaque exercice : Axel Sport (`assets/exercices/axel/<id>.webp`) une fois les 50 prêtes (`AXEL_COMPLET`), sinon l'ancienne. */
export const EXERCICE_IMAGES: Readonly<Record<ExerciceId, ImageSourcePropType>> = AXEL_COMPLET
  ? { ...ANCIENNES_IMAGES, ...AXEL_EXERCICE_IMAGES }
  : ANCIENNES_IMAGES;

/** Mascotte entière (`corps`, Axel = nouvelle version avec bandeau) et avatar (`tete`) de chaque coach. */
export const COACH_IMAGES: Readonly<Record<CoachId, { corps: ImageSourcePropType; tete: ImageSourcePropType }>> = {
  axel: {
    corps: require('@/assets/coachs/axel_corps.png'),
    tete: require('@/assets/coachs/axel_tete.webp'),
  },
  nova: {
    corps: require('@/assets/coachs/nova_corps.png'),
    tete: require('@/assets/coachs/nova_tete.webp'),
  },
  kai: {
    corps: require('@/assets/coachs/kai_corps.png'),
    tete: require('@/assets/coachs/kai_tete.webp'),
  },
};

/** Décors : podium, poses d'Axel et scènes illustrées (salle, étirements, course, sommet ; recadrées en bandeau 16:9). */
export const DECO_IMAGES = {
  squat: require('@/assets/deco/axel_squat.webp'),
  podium: require('@/assets/deco/deco_podium.webp'),
  pAxel: require('@/assets/deco/p_axel.webp'),
  posePoint: require('@/assets/deco/pose_point.webp'),
  poseSaut: require('@/assets/deco/pose_saut.webp'),
  salle: require('@/assets/deco/axel_salle.webp'),
  etirement: require('@/assets/deco/axel_etirement.webp'),
  course: require('@/assets/deco/axel_course.webp'),
  sommet: require('@/assets/deco/axel_sommet_scene.webp'),
  /** Montagne d'ascension (Progrès · Parcours) et relief illustratif d'un sentier (fiche), recadrés des maquettes de l'utilisateur. */
  ascension: require('@/assets/deco/ascension.webp'),
  relief: require('@/assets/deco/relief.webp'),
  /** Axel en méditation (maquette « Une pause pour toi ») : écran de respiration. */
  pause: require('@/assets/deco/axel_pause.webp'),
  /** Axel qui dort (maquettes Sommeil) : carte « Ce soir » et mode nuit. */
  dodo: require('@/assets/deco/axel_dodo.webp'),
  nuit: require('@/assets/deco/axel_nuit.webp'),
} satisfies Record<string, ImageSourcePropType>;

/** Mascotte NÉA (planche de l'utilisateur, oct. 2026, détourée) : de face, motivée, fatiguée, fière, bras croisés. */
export const MASCOTTE_IMAGES = {
  face: require('@/assets/mascotte/face.webp'),
  motive: require('@/assets/mascotte/motive.webp'),
  fatigue: require('@/assets/mascotte/fatigue.webp'),
  fier: require('@/assets/mascotte/fier.webp'),
  boude: require('@/assets/mascotte/boude.webp'),
} satisfies Record<ExpressionMascotte, ImageSourcePropType>;

/** Vidéo d'accueil en boucle. */
export const VIDEO_ACCUEIL: number = require('@/assets/deco/v_axel.mp4');
