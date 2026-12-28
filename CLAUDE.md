# NÉA — Coaching sportif IA

App iOS/Android (Expo, React Native, TypeScript, Expo Router). Langue : **français, tutoiement**.

## Sources de vérité

1. `docs/NEA-cahier-des-charges.md` : cahier des charges complet (produit, stack, règles de calcul, monétisation, plan de construction).
2. `prototype/nea-app.html` : prototype web = **référence visuelle et fonctionnelle exacte** (écrans, couleurs, textes). Toute la logique (`buildPlan()`, charges, calories, VFC, XP) est dans sa section `<script>`.
3. `src/data/` : données du prototype déjà extraites et typées (voir ci-dessous) ; ne pas les recopier depuis le HTML.

**Règle** : ne rien inventer qui n'est pas dans le prototype ou le cahier des charges. En cas de doute, demander. Code propre et typé (`strict`).

**Écarts validés avec le prototype** : âge minimum **14 ans partout** (`AGE_MIN`), le 13 ans de l'écran de réglages du prototype était une erreur ;
**pas d'offre « À vie »** : NÉA Plus = Annuel 59,99 $/an (3 jours gratuits) et Mensuel 12,99 $/mois (+ offre de sortie 39,99 $ la 1re année).
**Refonte graphite (sept. 2026, maquettes de l'utilisateur)** : fonds graphite `#222328`, cartes ardoise `#2D3038` (radius 20, sans
bordure), rose `#FF4FA3` réservé aux boutons principaux (rose plein), sélections, courbes, anneaux et icônes actives, mauve `#985275`
pour les séries secondaires (zones cardio en dégradé mauve → rose, toujours avec leur libellé) ; **police système** (`fonts.*` = graisses,
600 max pour les titres, 700 pour les plus forts) ; très peu de majuscules ; contrôle segmenté commun `Segmente`.
**4 onglets** (`TabBar`) : **Accueil** (Bonjour, anneaux « Ton bilan du jour » Effort / Récupération / Sommeil, mot du coach,
« Ta prochaine séance » + Commencer, NÉA Plus, « Tes repères » VFC nocturne et FC au repos ; avatar → Profil), **Entraînement**
(`EnTete` : titre, « + » → séances prêtes, segmenté Programme · Calendrier · Sorties (vélo, course, stationnaire)), **Progrès** (+ Ligue dessous, `Ligue integree`)
et **Coach** (`(tabs)/coach.tsx` : ressenti du jour, Adapter ma séance, Préparer ma semaine, dernier échange, saisie → `/chat`) ;
les routes `/accueil`, `/ligue`, `/programme`, `/velo`, `/progres`, `/profil` ne changent pas.
**Onboarding refait avec les designs 10K (oct. 2026, demandé par l'utilisateur, portés de SwiftUI en RN)** : prénom en grand champ centré
(`ObCentre`, Continuer collé au clavier) → **discussion** (`/onboarding/discussion`, `components/onboarding/Discussion.tsx` : NÉA écrit lettre
à lettre, toucher = tout afficher, anciens messages qui s'éloignent, réponses en pastilles, lueur orange qui respire, retour arrière dans le fil,
carte « Construit autour de toi ») pour objectifs, niveau, lieu (+ matériel de `GEAR`), séances et durée → âge sur une roue (14 à 99) → poids au
pavé numérique (KG / LBS, stocké en kg) → santé → **coach** (design 10K « Choix du coach » : « Salut … 👋 · Quel coach te ressemble ? », mascotte en grand qui respire,
changement de coach en fondu + échelle au glissement (`react-native-gesture-handler`, `GestureHandlerRootView` local), bulle à pointe où le coach
« réfléchit » (orbe `OrbeSiri` : 8 points en vague sur halo rose / violet / bleu / orange) puis dévoile en vague mot à mot (`TexteRevele`, 34 ms
par lettre, 1,2 à 6 s) ses phrases `quote` / `daily` / `prog` (`components/onboarding/ChoixCoach.tsx`, paquet 10K vérifié, sans ressource média : portrait = mascotte),
entrée en cascade (titre, bloc du bas, ruban qui monte), reflet sur Continuer à chaque coach, glisser le long du ruban ; mise en page de la maquette 10K
(oct. 2026, capture de l'utilisateur) : fond presque noir, bouton retour rond + « Comparer » en haut, « Quelle personnalité de coach préfères-tu ? », mascotte
en grand avec reflet au sol, bulle sur le corps sous le visage, nom seul à sa couleur, **Continuer blanc en relief** (exception validée au bouton orange),
pastille claire du ruban à halo de la couleur du coach ; entrées jouées une seule fois (`useEntree`, les `entering` se rejouaient au changement de coach), nom à sa couleur, ruban en arc avec les 4 têtes, « Comparer les 4 coachs ») → **engagement par appui long** (3 s sur la tête du coach,
3 engagements qui s'allument) → préparation → prêt ; 7 segments ; `niveau`, `lieu`, `rythme`, `profil` et `Regle.tsx` retirés ; `objectifs` ne
sert plus qu'au Profil ; pas d'`expo-haptics` (module natif absent du build 34).
**Onboarding viral (audit du 6 nov. 2026, `docs/audit-onboarding.md`)** : dans la discussion, après les objectifs, **le déclic**
« qu'est-ce qui t'a fait arrêter, les fois d'avant ? » (`FREINS` de `lib/declic.ts`, `freins` du profil, « première fois » exclusive) → NÉA répond
« Ce n'est pas un manque de volonté » + ce qui change (fonctions réelles seulement) ; « Ce qu'on règle » dans le résumé ; écran prêt :
« Cette fois, c'est différent » (freins barrés + solution) et **Ton défi NÉA** (profil tiré du 1er objectif, semaines / séances / heures du vrai plan,
« Défier un ami » = `Share` avec le lien App Store).
**Onboarding refait (maquettes, sept. 2026)** : petit titre en capitales (« TON EXPÉRIENCE »…), cartes à pastille de sélection (`Choices.tsx` :
`BigChoice`, `Coche`, `NombresSegmentes`, `PetitChoix`, `ListeCoches`, `InfoCarte`), niveau en barres, lieu + « Ton matériel » (matériel du lieu
d'après `GEAR`, pas de choix libre : `buildPlan` inchangé), rythme en bloc 2–7, poids sur une règle (`Regle.tsx`, affichage kg / lb, stocké en kg),
âge modifiable, santé en libellés courts (questions complètes dans « Pourquoi ces questions ? ») + « Aucune de ces situations », coach en carrousel
(spécialité = `style`, approche = 2 premiers `traits`, « Comparer les 4 coachs »), préparation en 4 étapes puis **`/onboarding/pret`** (« Ton
programme est prêt », jours de la semaine, 1re séance, « Modifier mes réponses ») → paywall refait (5 avantages, Annuel « Économise 62 % » /
Mensuel en $ CA, frise de l'essai) → compte. Bouton principal rose à texte graphite (`onPrimary`).
**4 coachs au lieu de 6** : Blaze et Rex retirés (coachs, 6 programmes, images) ; leurs 11 séances du catalogue passent à Luna (Blaze) et
Axel (Rex), leurs points de `recoCoach` aussi ; `coachValide()` remet un ancien état ou un joueur de la Ligue sur un coach existant ;
`comparer-plan` ne compare plus `recoCoach`. Nouvelles images des 4 coachs (style de l'icône), têtes avec un espace sous le visage (`CoachFace`).
**Onglet Programme allégé** : Mon plan (carrousel), « Séances prêtes » (onglets de lieu, 4 séances : accessibles puis proches du niveau,
« Tout voir » → `/seances` avec recherche, lieu et objectif) et une carte « Bibliothèque » → `/exercices` (recherche, groupes, fiche) ;
« À la une » et la recherche globale retirées ; morceaux communs dans `components/app/Catalogue.tsx`.
**Finitions** : barre d'XP de l'Accueil retirée ; « Connecter un capteur » (Progrès) et « Apple Santé et
Apple Watch » (Profil) ouvrent l'app Santé (`ouvrirSante`) ; bouton Google masqué (`GOOGLE_PRET` dans `compte.tsx`) tant qu'il n'est pas configuré.

**Accent orange (oct. 2026, choix de l'utilisateur) : tout le rose devient orange vif `#FF6B1A`** (les noms `colors.pink`, `pinkLight`,
`Nea.rose`… sont gardés) ; mauve secondaire → orange brûlé `#A0522D`, rose clair → `#FFA266`, zones Z1–Z5 `#7A6E66` → `#FFA266`,
badge kcal → `#FFB547` ; images recolorées (teinte +51°, script de décalage de teinte) : Axel, icône, démarrage, décor, 50 illustrations,
mascottes de la montre et des widgets, vidéo d'accueil (ffmpeg `hue=h=51:s=1.2`) ; `comparer-plan` traduit le rose du prototype en orange.
Partout ci-dessous, « rose » = cet orange. **Build 1.0.0 (15) envoyé à TestFlight** (thème orange).

**Direction artistique « nuit » (oct. 2026, maquettes de l'utilisateur, remplace la refonte graphite)** : fonds presque noirs
(`bg` #0E0E11, cartes `surface` #17171B à fin liseré `border`), orange #FF6B1A pour les actions, sélections, anneaux à lueur ;
**barre d'onglets flottante en pilule** (`TabBar`, 4 onglets : **Accueil**, **Programme** (rubriques Programme · Calendrier · Sorties ·
Rando ; `EnTete` avec sous-titre, `Rubriques`), **Progrès**, **Coach**) ; la Randonnée n'a plus d'onglet à elle (route `/rando` gardée) ;
**Accueil** (`Tableau.tsx`) : « NÉA » + cloche + profil, « Bonjour … · Ton rythme, aujourd'hui. », 2 grands anneaux Récupération / Effort,
carte du coach (tête, état de récupération, motivation du jour), prochaine séance avec image + Commencer, tuiles Sommeil / VFC, Ta journée ;
**Programme** (`ProgrammeHaut.tsx`) : semaine (coches / séances prévues), carte du programme avec progression, « Aujourd'hui » (image,
durée, 3 exercices, Lancer la séance), puis tes programmes, séances prêtes, bibliothèque ; **Coach** = conversation (`Conversation.tsx`,
aussi `/chat`) : en-tête centré « … , ton coach · À ton écoute », bulles, 2 séances adaptées, « Ta séance s'adapte à toi », ressentis
rapides, « Écris à … » ; **Progrès** (2e maquette) : « Tes progrès » + rubriques **Parcours · Statistiques · Collection · Ligue** (`ProgresVues.tsx`) :
Parcours = « Ton ascension » (montagne `DECO_IMAGES.ascension` recadrée de la maquette, repères des 3 derniers niveaux, cadenas au sommet,
hexagone du rang), XP vers le niveau suivant, XP au total / meilleure série, prochaine étape (1re quête du jour), défis, records ;
Statistiques = Semaine / Mois / Année, séances en barres orange, temps actif / calories / volume, sommeil moyen, VFC nocturne, FC moyenne,
poids (+ Ajouter), puis cercles, cœur, courbe du poids, territoires ; Collection = n / 67 cartes, filtres Toutes / Débloquées / À gagner,
succès mis en avant (objectifs), les 5 succès, grille de cartes ; Ligue = `Ligue integree` ; contrôle segmenté `Segmente` à pilule orange
partout ; **fiche d'un sentier** : tuile Difficulté, « Ton parcours en relief » (relief 3D propre au sentier `RELIEFS` de `randosImages.ts`, 6 sentiers, pastille « Sommet » au drapeau ; sinon `DECO_IMAGES.relief` « Aperçu illustratif » ; altitude du
sommet, Départ → Sommet → Retour, km · aller-retour / boucle), « Démarrer la rando » + « Ouvrir sur la montre » juste dessous ;
mises à jour à distance appliquées tout de suite (`store/majs.ts` : vérifie à l'ouverture et au retour, télécharge, relance).

**3 coachs et nouvelles mascottes (oct. 2026, planche de l'utilisateur : L'Allié bleu, Le Capitaine orange, Le Scientifique vert)** :
Luna retirée (comme Blaze et Rex) : ses 15 séances et ses points de `recoCoach` passent à Kai (confiance → Nova), ses 3 programmes supprimés ;
`coachValide` : Blaze et Luna → Kai, Rex → Axel ; `nettoyer` migre aussi les cartes `coach:luna` (`migrerJeu`) ; `comparer-plan` toujours à 0.
Axel = Le Capitaine, Nova = L'Allié, Kai = Le Scientifique (noms des coachs gardés). Images détourées par IA (ISNet, onnxruntime) :
corps, têtes (`<coach>_tete.webp`, bras levé effacé), montre, complications (+ `_teinte`), widgets, bandeau `ax_coach` ; **mascotte** remplacée
partout : `face` = l'Allié, `motive` = le Capitaine, `fier` = le Scientifique, `fatigue` = tête de l'Allié, `boude` = tête du Capitaine en colère
(+ pièces jointes `notif_*`) ; bienvenue = les 3 coachs qui flottent (Capitaine au centre) ; « Ton programme est prêt » = le coach choisi.
**Publié en production (EAS Update, 29 oct. 2026)** avec le nouvel onboarding et les correctifs d'achat.
Montre et widgets : nouvelles images au prochain build ; **scènes de l'app refaites (29 oct. 2026, visuels de l'utilisateur)** : `DECO_IMAGES.salle` (Capitaine aux haltères),
`etirement` (Scientifique sur le tapis), `course` (Allié en trail au lever du soleil), `dodo` et `nuit` (Allié au lit, recadrés à droite) ; restent `sommet`, `pause` et les `ax_*` de la montre.

**Fiche exercice (design 10K « Fiche exercice », process-routine-exercise, oct. 2026)** : `ExerciceSheet` refaite (paquet vérifié, 406 empreintes ;
ses médias sont ceux d'une autre app, non repris) : illustration en grand 3:4 à fondu sombre avec pastilles (groupe, séries × reps) et nom, « Le mouvement »
(3 étapes numérotées dans une carte), « Muscles travaillés » cochés (tirés de `muscles`, pas de « bénéfices » inventés), erreur à éviter, plan du coach
et charge, « Noter mes séries » ; « Voir la démo guidée » collé en bas (`Sheet` prend un `pied`).
**Fiche exercice en story (nov. 2026, captures de l'utilisateur, style « De quoi ton corps est fait »)** : `ExerciceSheet` en plein écran,
illustration en haut fondue dans le noir, traits de progression, petit titre orange en capitales, lignes en cartes (pastille, valeur orange à droite),
retour rond + « Suivant » ; pages Pour toi (séries, reps, repos, charge + zone) · Le mouvement (3 étapes) · À savoir (muscles, erreur, Noter mes séries),
la dernière → « Voir la démo guidée » ; remplace la mise en page 10K ci-dessus.
**Confort de lecture (nov. 2026, demandé par l'utilisateur, pour ceux qui voient un peu mal)** : toucher l'illustration ou « Agrandir »
(fiche exercice et séance en cours) ouvre **`ZoomExercice`** en plein écran (pincer jusqu'à ×5, glisser, double toucher ×2,5, gros boutons − / + et %,
rappel du plan, le mouvement en grands caractères) ; bouton **« Aa »** = grands caractères (+30 %, `store/lecture.ts`, clé `nea-lecture`, `taille()`)
sur la fiche (titres, étapes, muscles, erreur, plan, charge) et dans la séance (nom, consignes, charge, compteur de reps / chrono).

**Séance en cours (design 10K « Circuit — séance guidée », process-routine-session, nov. 2026)** : `seance-en-cours.tsx` en plein écran noir,
illustration en grand (toucher = zoom), barre du haut (✕, exercice, « Exercice n/N · Série s/S », pastille ronde du chrono dont l'anneau suit la séance
ou la série chronométrée, toucher = pause), FC / VFC / kcal, puces Agrandir et Aa, carte de la charge + zone, compteur de reps à gros − / +, message du coach,
séries en traits touchables, commandes Pause · grand bouton blanc (action principale + libellé) · Démo ; repos = grand anneau qui se vide, conseil du coach,
« Passer le repos » blanc ; logique `store/seance` inchangée.

**Coach caméra (demandé par l'utilisateur, nov. 2026, build 35+)** : caméra en direct + **exosquelette** : `modules/nea-montre/ios/CameraPose.swift`
(module `NeaCamera`, vue native `NeaPoseView` : AVCaptureSession avant / arrière, Apple Vision `VNDetectHumanBodyPoseRequest` sur l'iPhone, 15 articulations
lissées, squelette orange dessiné en natif, os en rouge pour les articulations en erreur (`alerte`), points envoyés au JS 15 fois / s `onPose` ; rien n'est
filmé ni envoyé ; `NSCameraUsageDescription`) ; `lib/mouvement.ts` (pur) : angle suivi par profil (pompes, dips, développés, tirages, tractions, curls,
élévations, squats, fentes, soulevés, ponts, planche en tenue), rep = repos → effort → repos, rep incomplète non comptée, corrections (gainage, buste,
genoux en dedans, coudes collés, tempo trop rapide) ; **squats mesurés par la profondeur** (`profondeur` : hauteur hanche → genou / tibia, 1 debout → 0 cuisses parallèles, seuils 0,85 → 0,45) car de face l'angle du genou paraît presque droit (retour de l'utilisateur : 0 rep comptée de face) ; `components/app/CameraCoach.tsx` (plein écran : compteur « n / cible », propres / incomplètes,
jauge d'amplitude, message du coach, voix `expo-speech` chargée seulement si `ExpoSpeech` existe, caméra avant / arrière, Recommencer, « Valider n reps »
→ `fixerReps` + série validée) ; entrées : puce « Caméra » de la séance en cours et « Filmer mon mouvement » (fiche, Le mouvement), cachées sans le module.
**Build 1.0.0 (37) compilé et envoyé à TestFlight (5 nov. 2026)** : coach caméra + GPS écran verrouillé + note native ; identifiants refaits via l'API
(certificat de distribution H5DKUUCSLZ jusqu'au 05/11/2027, profils App Store NA 9C743KCD28, NeaWidgets 8A56RSR6K4, NeaWatch 4FV47ZC9FD, NeaComplications K7VU7339W9),
`credentials.json` + `credentials/` locaux (ignorés par git), `credentialsSource: local` et clé d'envoi ajoutés à `eas.json` le temps du build puis retirés.
**Version 1.0.1 (5 nov. 2026)** : le build 37 (1.0.0) a été refusé par Apple (ITMS-90186 / 90062 : la 1.0.0 est déjà approuvée) ; `app.json` et les
`Info.plist` de la montre, des widgets et des complications passent à 1.0.1 (à garder égaux) ; `runtimeVersion` fixe, les mises à jour EAS restent compatibles.
**Version 1.0.1 préparée pour l'App Store (5 nov. 2026)** : build 38 = canal `preview` (TestFlight seulement) ; **build 1.0.1 (39) profil `production`**
(canal `production`) envoyé et VALID, attaché à la version 1.0.1 (`d57ba29f-…`, sortie après approbation), nouveautés fr-CA (coach caméra, GPS écran
verrouillé, séance, fiches, zoom, note) et note de vérification (caméra analysée sur l'iPhone, localisation « Toujours » seulement pendant une sortie
lancée par l'utilisateur, indicateur bleu) ; **soumise à la vérification d'Apple le 5 nov. 2026 à 15 h 51** (soumission `fd78d953-…`) ; **approuvée le 6 nov. 2026** (sortie automatique, `AFTER_APPROVAL`) ; après la sortie : publier la mise à jour production (correction des squats).

**Bibliothèque Axel Sport (nov. 2026, planches de l'utilisateur, en cours)** : remplacer les 50 illustrations d'exercices par la mascotte Axel Sport ;
`docs/axel-sport/` (LISEZMOI, inventaire réel tiré de `buildPlan` sur toutes les combinaisons + 41 séances prêtes, manifeste avec un prompt par exercice,
journal des générations, références, planches par programme et catalogue) ; images dans `assets/exercices/axel/<id>.webp` (détourées, transparentes),
`src/data/exercicesAxel.ts` généré par `scripts/axel-sport-integrer.ts` ; `EXERCICE_IMAGES` ne prend les images Axel qu'une fois les 50 prêtes (`AXEL_COMPLET`), sinon les anciennes ;
**50 / 50 intégrées (5 nov. 2026)** : lot complet de l'utilisateur (`axel-sport-50-exercices.zip`, ChatGPT), remplace le pilote ; `AXEL_COMPLET = true` ; détourage = ISNet ∪ écart de couleur au fond (garde barres, montants et tapis) ; à refaire : `squat_poids_corps` (tête différente) ; à vérifier : `curl_marteau` (prise) ; tâche planifiée quotidienne désactivée ; **publiée en production (5 nov. 2026)** avec la correction des squats ; `NOUVEAUTES` : Axel en tête, la caméra et le GPS en arrière-plan ne sont annoncés que si leur module natif existe (`besoin`, `nouveautesDispo`).

**Vagues de transition (DistortionWavesKit de Libraries.dev, MIT, demandées par l'utilisateur, 11 nov. 2026, build 40+, iOS 17+)** : sources du kit copiées
dans `modules/nea-montre/ios/Vagues/` (`@available(iOS 17.0, *)`, `ShaderLibrary.default`) ; `DistortionWaveShaders.metal` ajouté à la cible de l'app par
`plugins/withVagues.js` (type `sourcecode.metal`, compilé dans `default.metallib`, vérifié dans l'ipa du build 40) ; module `NeaVagues` (`NeaVaguesModule.swift`) :
`ouvrir` photographie l'écran et le fige dans une fenêtre au-dessus de l'app (touchers qui traversent), le JS navigue dessous sans animation
(`sansAnimation()` lu par les options de `_layout`), `reveler` photographie le nouvel écran et lance `DistortionWave` (palette `sunset`, coins 55) ;
`store/vague.ts` `avecVague(e, type, naviguer)` (source = `e.currentTarget` mesurée, focus = doigt ; sans le module : navigation normale) ;
branché sur « Lancer la séance » (Programme, détail, séances prêtes), « + » de la barre (anneau), « Commencer » de la bienvenue, « Découvrir mon
programme » ; build 1.0.1 (40) refusé (1.0.1 déjà approuvée) → **version 1.0.2** (app.json + Info.plist des 3 cibles) ; **build 1.0.2 (41) preview envoyé à TestFlight (11 nov. 2026)**.

**Designs Process V2 (11 nov. 2026, demandés par l'utilisateur, portés de SwiftUI en RN, sans module natif)** : **passage de niveau** (`v2-level-up` →
`components/app/PassageNiveau.tsx` : champ d'étoiles, hexagone du rang qui bascule de l'ancien au nouveau niveau (saut, inclinaison, rebond), halo,
onde, gerbe de 36 étincelles, « Niveau N », « RANG OR », puce « Rang … débloqué » au changement de rang, gains, Continuer en verre / Ouvrir mes cartes ;
`Fete.niveau` posé par `store/jeu` à la montée de niveau, `FeteHost` l'affiche en plein écran) ; **carte du coach** de l'Accueil (`v2-coach-home-card` →
`CarteMessageCoach` de `Bilan.tsx` : bulle à coins de 34 sur dégradé orange / brun, alerte « Ton bilan du jour t'attend », mot du jour en un texte,
« Demander à {coach}… » → `/chat`, « + » → `/coach`, entrée en cascade) ; **publiés en production (11 nov. 2026)**.

**Navigation principale (design 10K « Navigation principale », process-tab-bar, oct. 2026)** : `TabBar` refaite (paquet vérifié, 406 empreintes ;
ses icônes de Process non reprises) : capsule de 58 pt d'icônes seules (24 pt), pastille claire qui glisse vers l'onglet ouvert (icône orange),
bouton rond « + » à côté → `/ajouter` (à la place du scan de repas), barre réduite jusqu'à 85 % au défilement et rouverte en remontant ou au toucher
(`useDefilementOnglets` sur le défilement principal d'Accueil, Programme, Progrès, Profil, Sorties, Randonnée, Yoga : `Animated.ScrollView`) ; bandeau
du sport en direct gardé au-dessus. **Fiche exercice et navigation publiées en production (29 oct. 2026).**

**Paywall (design 10K « Abonnements », process-paywall, oct. 2026)** : écran principal de `/plus` refait, logique d'achat inchangée (RevenueCat,
éligibilité à l'essai, offre de sortie, Restaurer, mentions légales) : fond noir qui se réchauffe vers l'orange en bas, « Débloque ton plan personnalisé
avec NÉA Plus » (31 pt, NÉA Plus en orange), programme et coach en sous-titre, 3 avantages + « inclut également » + 2 (`Avantage`), choix Annuel / Mensuel
en rail à liseré avec pastille de verre qui glisse (`ChoixOffre`, prix barré = 12 mois au mensuel, badge « Économise 62 % » sur le bord), ligne de l'essai,
**bouton blanc à halo orange** (`BoutonBlanc`) ; la frise de l'essai est retirée. **Correctif du 30 oct.** : l'écran du coach plantait sur iPhone
(fonction non worklet appelée dans `useAnimatedStyle` du ruban) ; règle : dans un worklet, seulement des nombres ou des fonctions `'worklet'`.

**Accueil (design 10K « Accueil quotidien », process-home-page, oct. 2026)** : `(tabs)/accueil.tsx` + `components/app/AccueilDesign.tsx` :
« Salut {prénom} » + série en flamme (`FlammeSerie`, `serie` de lib/gel → Progrès) + cloche + profil ; **pile de 2 cartes sombres** (`PileCartes`,
148 pt, coins 24, mascotte du coach à droite, croix ronde, carte de dos qui dépasse de 11 pt à 94,5 % / 72 %) : « Bienvenue dans NÉA » à balayer,
puis « Essaie NÉA Plus gratuitement » (gratuit seulement, → paywall), cartes masquées gardées (`nea-accueil-cartes-masquees`) ; les cartes de l'Accueil
deviennent des sections (`TitreSection` 17 pt + action 13 pt à droite, 16 pt de marge, 36 pt entre sections, message du coach et cartes à découvrir
collés à la section d'avant) ; la carte `plus` de l'ordre personnalisé passe dans la pile.

**Progrès (design 10K « Progression », process-profile-progress, oct. 2026)** : en-tête « Tes progrès » 28 pt + 2 boutons ronds (calendrier →
`/programme?vue=calendrier`, profil) ; rubrique **Statistiques** = Semaine / Mois / Année + cartes de mesures (`components/app/Metriques.tsx`,
`CarteMetrique` : carte 28 pt, titre gris 14 pt, cadre sombre rayon 18, chiffre 34 pt + unité, graphique SVG 132 pt, « Évolution : … vs période
précédente. ») : Séances (barres + tendance en pointillés, dernière barre orange), Temps actif (aire), Sommeil moyen et VFC nocturne (courbe à points),
Poids (pointillés + axe, « + Ajouter ») ; l'ancienne carte Cœur, la courbe de poids et `StatsHaut` ne sont plus affichées ; cercles et citation gardés.

**Programme (designs 10K « Routine » et « Calendrier », process-routine-page / process-program-calendar, oct. 2026)** : rubrique Programme =
semaine en cercles de 40 pt (`SemaineJours` : numéro du jour, coche orange = fait, anneau = prévue, toucher → calendrier), programme en barre de traits
(`CarteProgramme` + `BarreTraits`, 52 pt), séance du jour (`Aujourdhui` : `TitreSection`, carte de la scène + pastilles durée / à la maison, carrousel
des exercices en grandes cartes 156 × 252 à coins de 22 avec « 3×12 », toucher = `ExerciceSheet`, Lancer la séance), « Tes programmes » en grandes
cartes (mascotte du coach, pastille « Semaine n/N » orange ou durée / cadenas), Séances prêtes et Bibliothèque en sections de 36 pt ;
**Calendrier** = mois en grand (« Octobre. »), « PROGRESSION · n jours actifs ce mois », carte du mois (flèches, cercles : fait en orange, prévue en
anneau, choisi cerclé de blanc ; au-delà de la semaine en cours seules les séances du plan sont prévues), panneau du jour (Faite / Aujourd'hui /
Prévue / Manquée / Repos, Voir la séance), chiffres Série · Ce mois · Semaine (orange plein), « Ton plan » + Modifier ma semaine. **Publié en production (29 oct. 2026).**

**Profil (design 10K « Réglages », process-settings, oct. 2026)** : barre du haut (retour rond, « Profil » centré), carte « Mon compte » (tête du coach,
prénom, coach · poids · âge → `/reglages`, puis niveau et rang avec XP en `BarreTraits`), sections à titre gris 13 pt et cartes à liseré (coins de 22),
lignes à icône seule (colonne 28 pt), titre 16 pt, précision grise, chevron ; bascules avec icône ; suppression en bouton rouge à liseré ;
pied « NÉA v1.0.0 · mise à jour du … » (`Updates.createdAt`). Toutes les entrées et la logique d'avant sont gardées. **Publié en production (29 oct. 2026).**

**Mises à jour annoncées + invitation à noter (designs 10K « Mise à jour d'app » et « Demande d'avis », maquette « Help us grow » de l'utilisateur, oct. 2026)** :
après chaque mise à jour EAS appliquée, `store/majs.ts` compare `Updates.updateId` à la dernière annoncée (`nea-maj-annoncee`, pas sur la 1re ouverture
de l'app installée ni avant l'onboarding) → la `TabBar` ouvre **`/nouveautes`** (feuille aux coins de 30 : icône sur lueur, « Nouveau », « NÉA a été mis à jour »,
liste `NOUVEAUTES` de `lib/nouveautes.ts` **à tenir à jour à chaque publication**, « C'est parti ») ; à la fermeture `inviterApresMaj` ouvre **`/noter`**
« Aide NÉA à grandir » (lauriers SVG + 5 étoiles, les 3 coachs, « Ton parcours avec NÉA » = vrais chiffres en cartes qui défilent, jamais de faux avis
ni de nombre d'utilisateurs, « Pas satisfait ? Écris-nous » (mail), bouton blanc « Noter NÉA » = fenêtre native (build 35+) sinon page « Écrire un avis »,
croix = plus tard, « Ne plus me demander ») si `!avisFini`, ≥ 1 activité, au plus tous les 3 jours ; aussi après la 3e activité (Accueil, tous les 120 j)
et depuis Profil → « Noter NÉA ». **Publiés en production (29 oct. 2026)** avec Progrès 10K et les nouvelles scènes.

**Anglais (12 nov. 2026, demandé par l'utilisateur : « traduis tout »)** : le français reste la langue source ; `src/i18n` traduit à l'affichage :
`Text` (enfants et `accessibilityLabel`) passe chaque texte dans `traduire()`, qui le cherche dans `en.json` (clé = texte français normalisé, ~2 800
entrées), puis par gabarit (`{0}`… dans l'ordre d'apparition, le texte fixe doit peser ≥ 30 % de la phrase, valeurs de moins de 5 lettres non traduites :
« Sam » n'est pas samedi), puis morceau par morceau (puce ou nombre en tête, `•`/`·`, `:`, virgules, phrases) ; sans traduction : français.
Langue = celle de l'appareil (`Intl`) ou le choix de Profil → Mon écran → « Langue · Language » (`nea-langue`, kv-store, l'app redémarre) ;
`src/lib` traduit par `tr()` de `lib/langue.ts` (branché par `@/i18n`, rien sous Node : `comparer-plan` inchangé) : Axel Enragé et motivation
(gabarit traduit avant `{p}`/`{s}`/`{n}`), abonnement, défi partagé ; notifications par `contenuTraduit`, alertes, partages, placeholders,
écriture lettre à lettre de l'onboarding (texte traduit avant découpage), dates (`locale()`), initiales des jours (`LETTRES_JOURS`).
Nouveau texte : l'ajouter à `en.json` (`scripts/extraire-textes.cjs` liste les textes de `src`, `src/i18n/ajouts.tsv` les ajouts à la main).
**Publié en production (12 nov. 2026).** Coach IA : l'app envoie `langue` à la fonction `coach`, qui répond en anglais (à redéployer).
**Fiche en-US** sur le brouillon de la version **1.0.2** (`644ec06a-…`, créé le 12 nov., sans build ni soumission) : sous-titre « AI workout & recovery coach »,
description, mots-clés, nouveautés, texte promo ; fr-CA : nouveautés 1.0.2 et « 3 coachs » ; captures en-US non faites (celles du fr-CA servent).
Pas traduits : montre, widgets et Activités en direct (Swift), pages légales du site.

**Refonte « sobre » (13 nov. 2026, demandée par l'utilisateur : « moins IA slop, plus UX » ; références réelles : captures App Store de Whoop,
Bevel, Ladder, Gentler Streak, Strava)** : noir neutre `#0B0B0C`, surfaces `#151516` / `#1D1D1F` **sans liseré ni ombre**, gris chauds ;
orange réservé à l'action principale, à la sélection et à la séance faite ; couleurs d'état `good` / `warn` / `error` seulement pour un état
(énergie du check-in) ; `glow()` ne dessine plus rien, `Glow` 3 fois plus discret (fêtes, mascotte), halos orange retirés (sauf paywall et `/noter`) ;
`Text variant="label"` = petit libellé en capitales espacées (« ÉNERGIE », « EN COURS », date de l'Accueil) ; chiffres serrés (`BigNumber`) ;
`Segmente` neutre (segment actif gris clair) ; onglet actif en blanc ; cartes radius 18 ; icônes décoratives blanches ou grises (plus orange) ;
émojis retirés des titres et bandeaux ; Accueil : date + « Salut », carte du coach à plat avec sa tête et « Le mot de … », champ « Demander à … » ;
Programme : semaine (prévue = anneau gris, aujourd'hui = blanc, faite = orange), `BarreTraits` = rail fin plein (plus de hachures), « Tes
programmes » en cartes typographiques (semaines en grand, plus la même mascotte sur chaque carte) ; Progrès : tuiles libellé + chiffre, gels
en chiffre, « Voir mon programme » en bouton gris ; calories en petit texte gris.
**Publiés en production (13 nov. 2026)** : refonte sobre, « Ton corps », séances à balayer, cadran de sommeil (l'Activité en direct attend le build 42).

**Designs Process « Activité en direct » et « Transitions au scroll » (13 nov. 2026, demandés par l'utilisateur)** : ZIP téléchargés (HTTP 200),
empreintes vérifiées, pas d'AGENTS.md dans les paquets. **Activité en direct** (`moneymaker-live-activity`, démonstration simulée) : paquet installé
tel quel par son `INSTALL.sh` dans `targets/widgets/Process/moneymaker-live-activity` (6 fichiers, compilés dans l'extension des widgets, dossier
synchronisé) ; l'Activité en direct du sport (`targets/widgets/SportActivite.swift`) reprend sa mise en page : libellé du sport en capitales, chrono en
chiffres fins `MMFont.number` + anneau d'intensité (part de la FC max, `NeaAnneau`), BPM, **courbe de FC** des 6 dernières minutes (`NeaLigneFC`,
`targets/widgets/NeaActiviteStyle.swift`, mécanique de `MMWLine` en orange sans lueur), filet, ligne du bas (zone, kcal, heure de départ), `MMWDots` ;
Dynamic Island « DURÉE » / « BPM » + courbe ; `ContentState` + `fc` et `fcMax` facultatifs (identiques des deux côtés), fonction native
`majActiviteFc` (le JS s'en sert si elle existe, sinon `majActivite`), courbe échantillonnée toutes les 15 s dans `store/sportLive.ts` ;
**build 42+ nécessaire** (Swift non compilé ici). **Transitions au scroll** (ScrollInteraction, SwiftUI « Type 3 ») : pas de projet Xcode (CNG),
portée en React Native sans module natif : `components/app/CarrouselEmpile.tsx` (cartes 220 × 330, aimantation, pile derrière la carte du centre,
sortie à 1,5 ×, échelle 0,9 depuis le bas, −10 pt, rotation 5° × phase autour du coin bas droit, premières cartes devant ; flou de 2 pt omis ;
mouvement réduit = carrousel simple) ; branché sur « Incontournables » de la Randonnée (14 sentiers, rando de la semaine en premier, vraies photos ;
les 6 photos Pexels du paquet ne sont pas reprises).

**Carrousel à balayer pour choisir sa séance + Cadran de sommeil (13 nov. 2026, demandés par l'utilisateur)** : Programme → **Séances prêtes** =
`CarrouselEmpile` de toutes les séances du lieu (triées comme avant), carte `CarteSeance` (`Catalogue.tsx` : état Gratuit / NÉA Plus / niveau,
illustration d'Axel du 1er exercice, titre, durée · exercices · niveau, « Ajouter à ma semaine » → planifier ; toucher → `/catalogue/[id]`), « Tout voir »
gardé. **Cadran de sommeil** (paquet Process `design-circular-sleep-slider`, ZIP HTTP 200, empreintes OK, pas d'AGENTS.md, SwiftUI iOS 26 sans
ressource) porté en React Native pour tous les iPhone : `components/app/CadranSommeil.tsx` (SVG + `Gesture.Pan` : horloge 24 h, chiffres toutes les 2 h,
60 traits, lune / soleil, anneau, arc avec crans, poignées lune (coucher) et cloche orange (réveil), écart minimum 0,1 tour = la plage tourne,
pas de 5 min) ; remplace la roue de `/reveil` (colonnes « COUCHER » / « RÉVEIL » en 24 h) ; l'objectif de sommeil = durée entre les deux poignées
(la feuille d'objectif déplace le coucher) ; `reglerReveil` inchangé.

**« Ton corps » (design Process « Corps », v2-flow-body, 13 nov. 2026, demandé par l'utilisateur)** : ZIP HTTP 200, 294 empreintes OK, pas d'AGENTS.md ;
le paquet est un kit d'app complet (Firebase, Strava…) dont le **jumeau 3D n'est pas repris** : ses modèles 3D (avatar `.glb` généré par un serveur, `DemoBodyAvatar.glb`)
ne sont pas fournis (README). Repris : **carte musculaire** de face et de dos, d'abord en polygones (react-body-highlighter), **remplacée le 13 nov. par la planche « couleurs codées »
de l'utilisateur (Nano Banana)** découpée en masques transparents (`scripts/decouper-corps.py` : teinte normalisée, brun / orange séparés par la luminosité,
miettes < 900 px écartées ; `assets/corps/<vue>_<muscle>.png` + `silhouette` + `lignes`, `src/data/corpsImages.ts`), teintés par `tintColor` dans `CarteMuscles`, **moteur de récupération** (`lib/corps.ts`, portage de `MuscleLoadEngine` + `MuscleAdvisor` : 15 muscles, dose par exercice (séries, reps,
nouveauté) sinon sport × durée × intensité (FC moyenne), décroissance τ = 36 h adaptée à l'habitude, seuils 55 % / 30 %, repos minimum, vert ≥ 50 / jaune
34–49 / rouge, séance conseillée, alertes surcharge et retravaillé fatigué ; groupes et sports de NÉA mis en correspondance) ; écran **`/corps`** (silhouettes,
légende, anneau moyen, séance conseillée, alertes, muscles par région, détail : délais et séances qui pèsent encore) ; entrées `EntreeCorps` dans Programme
(avant Séances prêtes) et Progrès → Statistiques ; le journal garde maintenant `exos` (séries faites, reps) des séances guidées et libres.

**Base d'exercices MoveKit (21 déc. 2026, demandée par l'utilisateur)** : 697 exercices de la base ouverte MoveKit (movekit-dev.github.io/exercise-database,
**données CC BY 4.0**, attribution « MoveKit, https://movekit.com » affichée dans la fiche et en bas de la bibliothèque) ; `python3 -I scripts/movekit-importer.py`
→ `src/data/movekit.json` (noms fr / en, autres noms, description française **passée au tutoiement**, muscles convertis en muscles de « Ton corps »,
matériel, niveau, MET) ; `src/data/movekit.ts` (`MOVEKIT`, identifiants `mk:<slug>`, `poidsMoveKit` : principaux 1, secondaires 0,5) ;
**vidéos et images MoveKit non reprises** (filigranées, réservées au développement ; packs propres payants) : muscles sur les silhouettes (`CarteMuscles couleurs`) ;
Bibliothèque → « Plus d'exercices » (même recherche et groupes, 40 à la fois), `MoveKitSheet` (pas de description en anglais), musculation libre
(`ExoLibre.id` accepte `mk:`, cherchés dans « Choisis un exercice », 30 au plus) ; `lib/corps.ts` : `groupeDe` peut rendre une charge par muscle.

**Mise à jour « conversion » (28 déc. 2026, demandée par l'utilisateur : « rendre encore plus viral », « vendre des abonnements vite »)**, branche
`claude/nea-1-1-conversion`, **codée, pas publiée** : **Défi 100 squats** (`lib/defi.ts`, `/defi`, `CarteDefi` en tête de l'Accueil, carte `defi`) : 90 jours, rythme
« Progressif » (30, +10 par semaine) ou « 100 dès le jour 1 », caméra ou ajout à la main, objectif atteint = `enregistrerMuscuLibre` une fois par jour, rappel à 19 h ;
**coach caméra : 3 utilisations gratuites puis NÉA Plus** (`lib/essaisCamera.ts`, `essaisCamera` du profil, comptée si ≥ 1 rep) ; **test caméra dans l'onboarding**
(`/onboarding/essai-camera`, 5 squats → score de forme, entre `pret` et le paywall, passable, sauté sans caméra ou si `healthFlagged`) ; **paywall refait** (`/plus?de=…`, titre selon
l'origine, `ouvrirPlus(origine)`, Axel + squelette `SquatSuivi`, frise de l'essai, avantages réellement payants seulement) avec **prix de l'App Store du pays** (`prixBoutique`, `lib/prix.ts`) ;
paywall une fois après la 1re séance (`plusApresSeance`) ; rappel de fin d'essai 30 h avant ; bannières cachées sur l'onboarding et le paywall ; voix de la caméra dans la langue de l'app ;
`store/suivi.ts` = étapes de vente vers PostHog, **coupé** sans `EXPO_PUBLIC_POSTHOG_KEY` (avant de l'activer : confidentialité de l'app + politique) ; fiche proposée `docs/aso-1.0.2.md`.
Le build 41 est sur le canal `preview` : pour l'App Store, refaire un build `production` (42).

**Bug du prototype corrigé** : pendant une séance, le prototype récupère les nouveaux intervalles RR avec `rr.slice(longueur avant)`,
qui ne renvoie plus rien quand sa mémoire de 300 RR est pleine (après ~4 min), donc VFC de séance à 0. L'app prend les derniers battements ajoutés.

## Avancement (section 12 du cahier des charges)

- [x] 1. Base : projet Expo, structure, design system, données extraites, images en fichiers, `CLAUDE.md`
- [x] 2. Onboarding complet + `buildPlan` (« C'est parti » → paywall → création de compte)
- [x] 3. Onglets Accueil, Programme, Calendrier, détail de séance, fiche exercice
- [x] 4. Séance en cours + récap (FC simulée en attendant Apple Santé), puis **onglet Progrès** (fidèle au prototype)
  - « Connecter un capteur » et la carte Sommeil de Progrès renvoient à Apple Santé (étape 6)
- [ ] 5. Supabase (comptes, sauvegarde, suppression) + **onglet Profil** (avec Conditions, Confidentialité et Supprimer mon compte)
  - fait et **validé sur iPhone** : projet Supabase « NÉA COACH » (Canada Central), email + mot de passe, sauvegarde auto (table `etats`), suppression réelle
    (`supprimer_mon_compte`), écran de compte, onglet Profil, Conditions, Confidentialité
  - `supabase/schema.sql` à exécuter dans SQL Editor (tables + RLS + fonction) ; valeurs publiques dans `.env`
  - **Sign in with Apple codé** (`connecterApple`, `expo-apple-authentication`, jeton vérifié par `signInWithIdToken`, prénom repris à la 1re
    connexion) : à activer dans Supabase (Authentication → Providers → Apple, Client IDs `com.neacoach.app,host.exp.Exponent`) et cocher
    « Sign In with Apple » sur l'identifiant `com.neacoach.app` (developer.apple.com) ; avant l'App Store, la suppression du compte devra
    aussi révoquer le jeton Apple (règle 5.1.1(v))
  - **Mot de passe oublié codé** (`MotDePasseSheet`, sans lien profond) : code reçu par email (`resetPasswordForEmail` puis `verifyOtp`
    type `recovery`), nouveau mot de passe (`updateUser`) ; le modèle d'email « Reset Password » de Supabase doit contenir `{{ .Token }}`
  - reste : Google (Google Cloud) ; SMTP personnalisé dans Supabase avant la sortie (l'envoi intégré est limité et réservé à l'équipe)
- [ ] 6. Apple Santé
  - fait (fidèle au prototype, testable dans Expo Go) : écran **Sommeil** (`/sommeil`, vSleep : score de nuit, 7 nuits, VFC nocturne,
    mesures), saisie de la nuit (`NuitSheet`, sleepSheet), **mesure de récupération d'1 min** (`/recuperation`, vHrv, FC simulée,
    même correction des RR que la séance), cartes Nuit / Récupération de l'Accueil, carte Sommeil de Progrès, ligne Sommeil du Profil ;
    `lib/sommeil.ts` (sleepScore, lastNight, baseHrv, recovStatus, hm) comparé au prototype par `comparer-plan`
  - Apple Santé (`lib/sante.ts`, `@kingstinct/react-native-healthkit`, lecture seule) : la feuille « Ta nuit » est préremplie avec la nuit
    de l'Apple Watch (coucher, réveil, VFC nocturne SDNN, FC au repos), la pesée avec le dernier poids. Chargé seulement hors Expo Go
    (`santeDisponible()`), donc Expo Go garde la saisie manuelle
  - choix : `react-native-health` du cahier des charges est à l'ancienne architecture (absente de RN 0.86), d'où `@kingstinct/react-native-healthkit`
  - ajouts validés (hors prototype) : **nuit importée seule** (`store/sante.ts`, à l'ouverture, 30 min après le réveil, qualité 4, jamais sur une
    nuit notée à la main, `Nuit.src = 'sante'`) ; **FC de la montre** en séance et vélo (`store/montre.ts` lit la FC de moins de 20 s toutes les
    5 s, le cœur simulé la suit, `SourceFC = 'montre'`, VFC toujours estimée ; libellé « Apple Watch ») ; **séances et sorties écrites** dans
    Apple Santé (`enregistrerEntrainement`, renforcement / vélo, calories, distance) ; **cercles** (`lib/cercles.ts`, `store/cercles.ts`,
    `Cercles.tsx`) : Bouger (kcal, objectif = séance moyenne du programme), Exercice (min, objectif = durée choisie), Sommeil (8 h),
    Récupération (VFC du jour / référence), carte sur l'Accueil et semaine dans Progrès ; avec Apple Santé, Bouger et Exercice = données Apple ;
    la carte de l'Accueil **remplace les cartes Nuit et Récupération** (readyCard) : lignes touchables (Sommeil → /sommeil avec le score de nuit,
    Récupération → /recuperation avec l'état de la mesure du jour)
  - **build TestFlight 1.0.0 (2) validé sur iPhone** (29 sept. 2026) : Apple Santé, connexion Apple, cercles OK ;
    FC en direct et mesure réelle = ceinture Bluetooth (pas prévue pour l'instant)
- [ ] 7. Vélo : **codé, à valider sur iPhone** (onglet `(tabs)/velo.tsx`, vBike)
  - extérieur : GPS réel (`expo-location`, autorisation « pendant l'utilisation ») sinon parcours simulé après 6 s ; carte **Apple Plans**
    (`react-native-maps`, `Carte.tsx`) avec tracé rose, et le quadrillage SVG du prototype dans le navigateur (`Carte.web.tsx`)
  - stationnaire (résistance 2 à 10), FC simulée, zones, dernière sortie (courbe FC, zones, « Ouvrir dans Plans »), historique ;
    enregistrée dès 30 s, XP 30 + 4/km, quête vélo dès 5 km ou 20 min ; l'horloge continue si on change d'onglet (`store/velo.ts`)
  - les sorties vélo du programme ouvrent l'onglet (`lancerSortie`) ; `lib/velo.ts` (hav, proj) comparé au prototype
  - **chrono juste écran verrouillé (4 nov. 2026, retour d'une utilisatrice, publié en production)** : vélo, course et rando comptent le temps
    depuis l'heure de départ (`lib/chrono.ts`, pauses retirées, rattrapage au retour `AppState`) au lieu de +1 s par tic (minuteur suspendu par iOS)
  - **GPS écran verrouillé codé (build 35, pas encore compilé)** : `store/gpsFond.ts` (`expo-task-manager`, `startLocationUpdatesAsync`, activité
    Fitness, indicateur bleu, autorisation « Toujours », `isIosBackgroundLocationEnabled` dans `app.json`) ; sans le module natif ou sans « Toujours » :
    `watchPositionAsync` au premier plan comme avant ; le build demande les identifiants Apple (variables `EXPO_ASC_*` de `scripts/build-ios.sh`)
  - reste : notification VFC post-sortie (étape 8)
- [ ] 8. Notifications : **codées, à valider sur iPhone**
  - fidèles au prototype : rappel « VFC post-entraînement » après séance et sortie (délai 6 s à 1 h), « Bilan de ta nuit » /
    « Comment as-tu dormi ? » dans les 4 h après le réveil, « C'est l'heure de te coucher » ; écran `/notifications` (liste, « Tester »),
    feuille de réglages (`NotifSheet`, depuis la liste, Sommeil et Profil), bannière dans l'app (`NotifBanniere`), point rose sur la cloche
  - `lib/notifs.ts` (notifTick, textes) comparé au prototype ; état sauvegardé dans le profil (nset, pending, notifs, lastWake, lastBed)
  - notifications du téléphone app fermée (`store/notifs.ts`, `expo-notifications`, locales donc possibles dans Expo Go) après
    « Autoriser aussi hors de l'app » ; le bilan programmé d'avance affiche le plus souvent « Comment as-tu dormi ? »
  - l'essai NÉA Plus (« Ton essai se termine demain ») viendra avec l'étape 11
- [ ] 9. Coach IA (Edge Function) : **codé, à déployer puis valider sur iPhone**
  - écran `/chat` fidèle à vChat (accueil du coach, bulles, « … », questions rapides, « N messages gratuits aujourd'hui • Illimité avec
    NÉA Plus », saisie) ; ouvert par l'avatar et la citation de l'Accueil et « Parler à … » du Programme ; quête « coach »
  - `supabase/functions/coach/index.ts` (Deno, SDK `@anthropic-ai/sdk`, modèle `claude-opus-5`, effort bas, secours `fallbacks: "default"`) :
    compte connecté obligatoire, consigne du prototype (personnage, tutoiement, 2 à 4 phrases, pas de conseil médical), 10 derniers messages
    + résumé du profil (jamais l'email), clé `ANTHROPIC_API_KEY` en secret de la fonction
  - limite de 3 messages par jour comptée côté serveur (`supabase/coach.sql`, table `coach_quota`, RPC réservées à service_role) et
    dans l'app (`chatQ`) ; sans compte ou si le modèle ne répond pas : réponses de secours du prototype (`lib/coach.ts`)
  - à faire : exécuter `coach.sql`, ajouter le secret, déployer la fonction `coach` (sans « Verify JWT », la fonction vérifie elle-même)
- [ ] 10. Ligue : **codée, à valider sur iPhone** (onglet fidèle à vLigue ; amis et équipes réels à la place des exemples du mode démo)
  - `supabase/ligue.sql` à exécuter dans SQL Editor (après `schema.sql`) : tables `joueurs`, `amities`, `equipes` fermées (RLS sans règle),
    tout passe par des fonctions `security definer` limitées au compte connecté (`ligue_maj`, `ligue_etat`, `ajouter_ami`, `creer_equipe`,
    `rejoindre_equipe`, `quitter_equipe`, `renommer_equipe`)
  - choix validés : ami ajouté en saisissant son code (mutuel, immédiat) ; une équipe par personne, 5 membres max, on crée la sienne ou on
    rejoint celle d'un ami ; boost Équipe x1,2 si 3 membres actifs dans la semaine ; classement « Équipes » = toutes les équipes (nom + XP)
  - sans compte : niveau, boosts, Turbo et quêtes locaux, classement réduit à soi, carte « Créer mon compte »
  - Turbo « Activer » renvoie à NÉA Plus (étape 11) ; icône `bolt` absente du prototype (éclair ajouté)
- [ ] 11. NÉA Plus (RevenueCat) : **vrais achats actifs (oct. 2026), à tester en sandbox sur iPhone**
  - **fait par l'utilisateur (7 oct. 2026)** : contrat Paid Apps **actif** (bloqué un mois faute de formulaires fiscaux), banque, formulaires
    fiscaux (TVQ FP 2506-V, W-8BEN article 7(1) 0 %, certificat américain), statut de marchand DSA (UE), partie XX (services personnels : non),
    dispositifs médicaux (aucun) ; RevenueCat : app « NEA (App Store) » `com.neacoach.app`, clé d'achat intégré .p8 valide (Key ID 4A2592768H),
    3 produits rattachés au droit `plus` (« Could not check » = pas de clé App Store Connect API, sans effet sur les achats) ;
    `EXPO_PUBLIC_REVENUECAT_IOS_KEY` (clé `appl_`) dans EAS preview + production, publiée en EAS Update
  - **captures de revue téléversées par l'API** (paywall rendu en 1290 × 2796) : les 3 abonnements passent de MISSING_METADATA à
    **READY_TO_SUBMIT** (sinon l'App Store ne renvoie pas les produits, même en TestFlight) ; `acheterReel` rend `introuvable` dans ce cas
  - reste : achat de test (TestFlight = gratuit) ; URL des notifications serveur RevenueCat dans App Store Connect (production + sandbox, v2) ;
    secret `REVENUECAT_SECRET_KEY` de la fonction `coach`
  - paywall `/plus` fidèle à vPaywall (coach, titre personnalisé, courbe, 5 avantages, 2 offres (annuel, mensuel), frise de l'essai, X après 2 s, textes
    légaux, Restaurer / Conditions / Confidentialité) ; `?suite=compte` après « C'est parti » de l'onboarding (puis création de compte)
  - offre de sortie une seule fois (39,99 $ la 1re année, compte à rebours réel de 10 min), feuille d'achat, « Ton abonnement »
    (annuler / réactiver) depuis la ligne NÉA Plus du Profil, rappel « Ton essai se termine demain » au jour 2 (notifications)
  - `lib/premium.ts` : isPremium lit `premium` du profil (sauvegardé et synchronisé avec le compte) ; séances, programmes, coach illimité,
    Turbo et carte « Essaie NÉA Plus » suivent l'abonnement ; tous les boutons « NÉA Plus » passent par `ouvrirPlus()`
  - **vrais achats codés (build 1.0.0 (16) envoyé à TestFlight)** : `store/achats.ts` (RevenueCat `react-native-purchases`, droit `plus`) actif si
    `EXPO_PUBLIC_REVENUECAT_IOS_KEY` (clé publique, variable EAS de l'environnement preview/production) et hors Expo Go, sinon achat simulé ;
    paywall → feuille de paiement d'Apple, Restaurer → `restorePurchases`, « Ton abonnement » → `showManageSubscriptions` ; compte NÉA =
    `appUserID` RevenueCat ; l'abonnement reçu remplace `premium` du profil (`recompenserAchat` : +50 XP, rappel de fin d'essai)
  - **produits créés via l'API** (groupe « NÉA Plus » 22431970, 175 pays, prix équivalents au Canada) : `com.neacoach.app.plus.annuel`
    (59,99 $/an, essai gratuit 3 j), `…plus.annuel.offre` (59,99 $/an, 1re année payée d'avance 39,99 $), `…plus.mensuel` (12,99 $/mois)
  - reste (utilisateur) : contrat « Paid Apps » + banque + fiscalité dans App Store Connect ; compte RevenueCat (projet, app iOS
    `com.neacoach.app`, clé In-App Purchase .p8, droit `plus` avec les 3 produits, offering par défaut) ; capture de revue de chaque
    abonnement ; puis la limite du coach côté serveur doit lire l'abonnement (aujourd'hui 3 messages/jour pour tous côté serveur)
- [ ] **App Apple Watch (maquettes de l'utilisateur, V1 = séances)** : **build TestFlight 1.0.0 (3) compilé et envoyé (30 sept. 2026), à valider sur la montre**
  - cible watchOS SwiftUI `targets/watch/` (`@bacons/apple-targets`, nom `NeaWatch`, `com.neacoach.app.watchkitapp`, watchOS 10) :
    Accueil (bonjour, coach, prochaine séance, Commencer), Tes séances, Détail (Démarrer), Répétitions (comptage **estimé** par
    l'accéléromètre, `Compteur.swift`), Validation (reps −/+, charge modifiable), Repos (anneau, + 15 s, Passer, À suivre), Bilan
    (durée, séries, FC moyenne, énergie, Enregistrer) ; FC et calories de la montre (`HKWorkoutSession`, `Entrainement.swift`),
    séance enregistrée dans Apple Santé par la montre
  - liaison `modules/nea-montre` (module Expo local, WatchConnectivity) + `store/liaisonMontre.ts` : l'iPhone envoie prénom, coach et
    séances de la semaine avec les charges (`updateApplicationContext`) ; la montre renvoie la séance terminée (`transferUserInfo`),
    ajoutée au journal avec XP, série, quête et rappel VFC ; contrat JSON commun `Modeles.swift` ↔ `liaisonMontre.ts`
  - **hub (build 4)** : Accueil = scores du jour (anneaux Effort / Récup. / Sommeil) + prochaine séance + mot du coach + menu (Séances, Vélo,
    Récup., Respirer, Coach, Progrès, Réglages) ; Récupération (sommeil, FC au repos, VFC nocturne), Respiration guidée 2 min (4 s / 6 s,
    enregistrée en pleine conscience), Mesure 1 min (FC du capteur + dernière VFC SDNN de Santé → `noterMesure`), Vélo extérieur (GPS,
    km, km/h, zone sur la FC max envoyée par l'iPhone, carte MapKit avec tracé, route enregistrée dans Santé → journal + XP comme sur
    l'iPhone), Coach (message du jour, dernier échange, ressenti envoyé au coach via l'iPhone), Progrès, Réglages (iPhone, Santé,
    vibrations, unités, synchroniser) ; contrat v2 (champs optionnels, compatible avec le build 3) ; messages montre → iPhone
    `{type, json}` (seance, velo, mesure, coach), événement `messageMontre` (le JS gère aussi `seanceMontre` du build 3)
  - **fin d'activité (build 5)** : la montre envoie aussi un message direct (réveille l'iPhone) ; le module iPhone démarre la liaison
    au lancement (`NeaMontreAppDelegate`, `subscriberDidRegister`) et pose une **notification** « Vélo · 02:12 » / « <séance> · mm:ss »
    quand NÉA n'est pas au premier plan (une fois par date de fin) ; au premier plan : bannière NÉA (`annoncer`, notification `activite`) ;
    toucher → **récap `/activite?d=`** (durée, calories, distance / volume, vitesse, FC moy / max, courbe de FC et zones lues dans
    Apple Santé via `fcEntre`) ; journal : `debut` et `src: 'montre'` ; calories estimées si la montre renvoie 0
  - **restructuration (maquettes 02–15 + cadran)** : titres roses avec retour (`.tint`), gros chiffres à lueur (`GrosChiffre`), Accueil =
    prochaine séance + Démarrer + menu en lignes ; Séances (celle du jour en avant) + **Explorer** (6 séances prêtes accessibles envoyées
    par l'iPhone) ; Détail avec **échauffement 5 min** (validé, `DUREE_ECHAUFFEMENT`) ; séance : Répétitions, Valider, Repos (barre),
    **En pause** (bouton pause en haut, temps arrêté), Bilan ; Vélo (vitesse en grand, pause Reprendre / Terminer), Parcours (carte plein
    écran), Récupération (sommeil en grand), Respiration, **Mon coach** (grille des 4, « Choisir » → iPhone `coach-choix` → `pickCoach`),
    Réglages en liste
  - **complications** `targets/watch-widgets/` (`NeaComplications`, `com.neacoach.app.watchkitapp.complications`, embarquées dans la montre) :
    Score santé (moyenne Effort / Récup. / Sommeil connus), Pas (Santé), Ma séance (`nea://seance` lance la séance du jour), Ton coach
    (rond, ou grand : mascotte + séance du jour, build 7) ;
    données via le groupe `group.com.neacoach.app` (`Cadran.publier`) : groupe créé et coché sur les deux identifiants de la montre ;
    profils App Store avec le groupe : montre 972FATG5W5, complications Y98HZL5A52 (QR8XTVUJF3, jusqu'au 29/09/2027) ;
    **build 1.0.0 (6)** validé (cadran Modulaire rose) ; **build 7** : coach en grand ; **build 9** : + widgets iPhone ; **build 10** : widgets roses, mascotte `_teinte` (opacité = clarté) sur les cadrans teintés (`widgetRenderingMode`)
  - **refonte « Entraînement au poignet » (maquette 01 Choisir · 02 Suivre · 03 Contrôler, build 17)** : Accueil = « Entraînement »
    (Musculation = prochaine séance, Course, Vélo ; choix gardé, Démarrer) puis « Plus » (séances, récup., respiration, coach, progrès,
    réglages) ; séance et sortie en pages à glisser comme l'app Exercice : Commandes (Terminer, Pause, Nouveau = enregistre et revient
    au choix, Segment) ← Suivre (chrono orange, kcal actives / totales, BPM ; km, vitesse ou allure pour les sorties) → séance guidée
    (revient devant à chaque étape) ou Parcours (carte fixe) ; `Activite.swift`, kcal au repos lues dans Santé
  - **« Du téléphone au poignet » (maquette, build 18)** : « Ouvrir sur la montre » (`BoutonMontre`, détail d'une séance de la
    semaine ou d'une séance prête, si une montre est jumelée) → `useChoixMontre` (`nea-montre-choix`, valable le jour même, effacé
    quand la montre renvoie une séance) → `choisie` + `choisieProg` (programme · semaine n/N, ou « Séance prête ») dans l'état ;
    le module lance l'app de la montre (`ouvrirSurMontre`, `startWatchApp`) qui ouvre « Ma séance · Liée à l'iPhone »
    (`BlocMaSeance` en haut de l'accueil, Démarrer, Voir les exercices ; `DelegueMontre.handle`) ; Musculation lance cette séance ;
    écran des reps : « Exercice n/N », « 08 / 10 reps », série, charge et FC, Fin de série
  - reste : `targets/watch/Info.plist` : version 1.0.1 à garder
    égale à celle de l'app (EAS remplace le numéro de build)
  - build : identifiant `com.neacoach.app.watchkitapp` (V7BH4BY5RD, HealthKit) + profil App Store S67853B35U (jusqu'au 29/09/2027) créés via l'API ;
    `credentials.json` multi-cibles (`NA` profil CD645KQZ8X avec le groupe, `NeaWatch`, `NeaComplications`, `NeaWidgets` A22Y52K2DH), `credentialsSource: local` temporaire, puis `eas submit` (clé API temporaire dans le profil d'envoi)
- [ ] **Profil, écran d'accueil, widgets** : Profil en sections (Mon programme, Mon écran, Alertes avec bascules, Santé, Abonnement et
  compte, Aide) ; « Mon écran d'accueil » (`/personnaliser`, `lib/accueil.ts`, `accueil` dans le profil : cartes affichées et ordre) ;
  **widgets iPhone** `targets/widgets/` (WidgetKit, `com.neacoach.app.widgets` 68R3D4T25T, HealthKit + groupe, profil PZ4KG737T5 ; groupe
  `group.com.neacoach.app` dans `app.json`) ; **build 11 = maquette noire à lueur rose** avec la mascotte du coach (`<coach>_corps`) :
  Prochaine séance (moyen, `nea://seance/<jour>`, + rectangulaire), Score NÉA (petit, même moyenne que la montre, + rond ; kind `NeaBilan`),
  Pas (petit, objectif 10 000), Fréquence cardiaque (moyen), Aperçu du jour (grand), Horloge (moyen) ; pas et dernière FC lus par
  l'extension dans Apple Santé (gardés dans le groupe pour l'écran verrouillé), le reste écrit par l'app (`ecrireWidget` : coach, jour) ;
  **build 1.0.0 (11) compilé et envoyé à TestFlight** (widgets + territoires + course) ;
  page `/widgets` (aperçu + marche à suivre) ; le groupe d'apps se crée à la main sur developer.apple.com (pas d'API)
- [ ] **Territoires + Course (hors cahier des charges, demandés par l'utilisateur, oct. 2026)** : **codés, à valider sur iPhone et montre**
  - règles validées : ville en hexagones (~150 m, `lib/territoires.ts`, grille Mercator pointe en haut, `TAILLE` 120) ; **cases traversées**
    (`casesTrace`, pas d'un tiers de case, sauts GPS > 600 m ignorés) ; **tous les joueurs NÉA** (amis et équipe en mauve) ; **vol + bouclier
    24 h** ; case sans passage depuis 14 jours = libre ; seul le vrai GPS compte (pas le simulé ni le stationnaire)
  - `supabase/territoires.sql` à exécuter (après `ligue.sql`) : table `territoires` (q, r, proprio, pris, vu) fermée, RPC `conquerir`
    (3 000 cases max), `territoires_zone` (4 000 max, lien moi / ami / equipe / autre, bouclier), `territoires_classement` (quartier ~20 cases,
    ville ~100) ; testé sur un Postgres local (prise, bouclier, vol, carte, classement)
  - `store/territoires.ts` : file d'attente sauvegardée (`nea-territoires`) envoyée à la connexion ; écran **`/territoires`** (carte Apple Plans
    avec hexagones `CarteTerritoires`, légende, tes cases, surface, bouclier, classement Quartier / Ville, règles) ; entrée `EntreeTerritoires`
    dans Sorties et Progrès ; résultat de la conquête dans « Dernière sortie »
  - **Course** : 3e mode de l'onglet **Sorties** (ex-« Vélo ») : GPS, allure min/km, calories ≈ 1 kcal/kg/km, XP 30 + 8/km, log `course`,
    Santé (HKWorkoutActivityType 37, distance course), rappel VFC ; **montre** : menu « Course » (`VeloView(course:)`, `.running`, allure),
    le vélo et la course envoient `sport` et `pts` (500 points max) → l'iPhone conquiert les cases
- [ ] **Alertes santé de l'iPhone (hors prototype, demandées par l'utilisateur, oct. 2026, comme StressWatch / OtterLife)** : **build 1.0.0 (14)
  envoyé à TestFlight** ; textes drôles avec emojis, plusieurs variantes tirées au hasard (validés par l'utilisateur) ; « Tester mes alertes »
  (Profil, 4 exemples `nea.test.*`, JS, publié en EAS Update) ; `reprogrammer()` n'annule plus les notifications `nea.*` du module natif
  - natif `modules/nea-montre/ios/AlertesSante.swift` : `HKObserverQuery` + livraison en arrière-plan (horaire) sur VFC SDNN, pas et calories
    actives, relancés au lancement (`NeaMontreAppDelegate`) ; notifications locales posées par l'iPhone même app fermée :
    **VFC et fatigue** (« VFC 84 ms · Excellent · 19:06 », au plus 1/h de 8 h à 22 h ; écart à la moyenne 14 j : ≥ +10 % Excellent,
    ±10 % Bon, jusqu'à −25 % Fatigue, au-delà Surcharge), **pas** (80 % puis 10 000, 1 fois/jour chacun), **vélo et dépense du jour**
    (1 fois entre 16 h et 20 h : kcal restantes de l'objectif Bouger et minutes de vélo selon la forme, repos si surcharge), **eau**
    (rappels quotidiens 10 h → 20 h toutes les 2 h, `UNCalendarNotificationTrigger`)
  - réglages `alertesSante` du profil (Profil → « Alertes santé (Apple Watch) »), envoyés par `store/alertes.ts` (`configurerAlertes`, groupe
    d'apps, clé `alertes`) avec objectif kcal, objectif de pas et poids ; toucher : VFC → /recuperation, vélo → /velo, pas → /accueil
- [ ] **Motivation + cœur (hors prototype, demandés par l'utilisateur, oct. 2026)** : **publiés en EAS Update, à valider sur iPhone**
  - `lib/motivation.ts` : **123 messages** (tutoiement, emojis, `{p}` = prénom), `motivationDuJour(progStart, prénom, date)` : ordre mélangé
    par personne et par cycle (compté depuis son 1er jour), aucun message revu avant d'avoir vu les 123 ; sur l'Accueil (carte du coach, à la
    place de `c.daily`), sur la montre (`coachInfo.daily`) et en notification chaque matin (7 jours programmés d'avance, `nset.motiv` / `motivT`)
  - `lib/bilanCoeur.ts` : **bilan du cœur** de la dernière nuit (FC au repos, VFC) vs les 14 nuits d'avant (≥ 3) : top, stable, FC haute
    (≥ +5 bpm), VFC basse (≤ −15 %), surcharge (les deux) ; verdict + conseil du jour (banque par état, pas un avis médical) ;
    `verifierCoeur` (store/notifs) une fois par nuit des dernières 24 h → notification `coeur` (liste + bannière, toucher → Sommeil) ;
    **conseil cœur** programmé un jour sur deux à 17 h 30 (`conseilRythme`, jamais le même deux jours de suite) ; réglage `nset.coeur`
  - bascules « Motivation du jour », « Rappel de séance » et « Mon cœur » dans `NotifSheet` et Profil → Alertes ; « Tester mes alertes » : 8 exemples
  - **notifications dessinées sur la montre (maquettes de l'utilisateur, comme OtterLife, build 21)** : `AlertesSante.swift` pose la VFC de l'heure
    (au plus 1/h, 8 h–22 h, dernière mesure) avec la catégorie `NEA_VFC_<niveau>` (0 Excellent, 1 Stable, 2 Fatigue, 3 Surcharge) et `nea`
    (ms, écart %, heure) dans `body`, la **récupération du matin** (6 h–12 h, VFC du jour / moyenne, `NEA_RECUP`) ; catégories et boutons
    enregistrés au lancement (`enregistrerCategories`) ; JS : **« On bouge ensemble ? »** à 18 h les jours de séance (`NEA_SEANCE`, `nset.seance`),
    boutons gérés dans `demarrerNotifs` (`nea.plustard` = même notification dans 30 min, `nea.seance`, `nea.respirer` / `nea.calme`, `nea.recup`) ;
    montre : `Notifications.swift` (`ControleurNotif` + `WKNotificationScene` par catégorie : Axel selon l'état (`ax_*` recadrés des maquettes),
    « Stable · 62 ms », barre gris → orange, « Dernière mesure », ressenti Énergique / Détendu / Fatigué / Stressé et son bouton : Lancer ma
    séance, Moment calme, Mode récupération, Respirer 1 min ; `ReponsesNotif` ouvre Respiration, Récupération ou la séance)
- [ ] **Transitions + « Ta journée » (hors prototype, demandés par l'utilisateur, oct. 2026)** : **publiés en EAS Update, à valider sur iPhone**
  - transitions natives (`_layout.tsx`) : détails `ios_from_right` + retour par glissement plein écran, activités en cours / récaps /
    ouverture des cartes `fade_from_bottom`, paywall et chat `slide_from_bottom`, accueil / onboarding / onglets en fondu ; onglets `shift`
    avec ressort ; **`Appui`** (`components/ui/Appui.tsx`) : carte qui s'enfonce et rebondit au toucher (Reanimated, `s.set`), placement
    gardé dehors (flex, largeur, marges) ; cartes de l'Accueil, liste « À explorer » et fiche d'un sentier qui apparaissent en cascade (`FadeInDown`)
  - **« Ta journée »** (`lib/journee.ts`, `components/app/Journee.tsx`, carte `journee` de l'Accueil sous le bilan, ajoutée aussi aux ordres
    déjà personnalisés) : séance du jour (ou « Bouge 20 minutes » les jours de repos), objectif Bouger, mesure de récupération, nuit,
    8 verres d'eau (bouton +), 2 min pour souffler ; cochées d'après le journal, l'eau et la respiration à la main (`journee` du profil,
    remis à zéro chaque jour) ; anneau n/6 animé, toucher → l'écran qui va avec ; tout coché → fête « Journée parfaite ! » + 30 XP (1 fois/jour)
- [ ] **Fiche App Store (oct. 2026)** : 5 visuels iPhone 6,9" (`APP_IPHONE_67`) + 4 captures Apple Watch (`APP_WATCH_SERIES_4`, 368 × 448)
  téléversés par l'API ; sous-titre, description (avec mentions d'abonnement), mots-clés, texte promotionnel (fr-CA) ; **site public**
  `site/` sur l'hébergement Expo **https://nea-coach.expo.app** (`npm run site` : `scripts/generer-site.ts` génère confidentialite.html,
  conditions.html, support.html depuis `src/data/legal.ts` ; `index.html` gardé s'il existe, à remplacer par la page ChatGPT) ; URL de
  confidentialité, support et marketing renseignées ; contact : NÉA, édité par Louis Leperlier, Québec, nea.coach.app@gmail.com
  - catégories Santé et forme + Sports, classification d'âge remplie (13+, l'app impose 14 ans) ; reste : questionnaire « App Privacy »
    (pas d'API, à remplir dans App Store Connect), vrais achats (RevenueCat, contrat Paid Apps)
- [ ] **Jeu : cartes récompense, records, défis, fêtes (hors prototype, demandés par l'utilisateur, oct. 2026)** : **codés, publiés en EAS Update, à valider sur iPhone**
  - choix validés : 1 carte par activité terminée (iPhone ou montre) ; booster de 3 (1 Rare garantie) par niveau et par défi de la semaine ;
    1 carte Rare+ par record ; collection + bonus (doubles → XP : Commune 5, Rare 15, Épique 40, Légendaire 100 ; Légendaire nouvelle → +1 Turbo x2) ;
    cartes = 50 exercices + 4 coachs (`lib/jeu.ts` : Légendaire = coach, Épique = exercice niveau ≥ 2, Rare = niveau 1 machine / poulie / vélo,
    Commune = le reste ; chances 62 / 26 / 10 / 2 %)
  - état `jeu` dans le profil (sauvegardé avec le compte) : cartes, paquets à ouvrir, records, défis réussis ; `store/jeu.ts` écoute le profil
    (activité ajoutée une à une, niveau via addXp, défis) et pose les fêtes (`useFetes`) ; la montée de niveau n'affiche plus de toast
  - écrans `/cartes` (collection, filtres de rareté, fiche) et `/cartes/ouvrir` (cartes face cachée à retourner, lueur des rares, doubles → XP) ;
    `FeteHost` (confettis Reanimated, coach, vibration `Vibration`, « Ouvrir mes cartes ») ; **cadres dessinés par l'utilisateur** (`assets/cartes/` :
    commune, epique, legendaire, dos ; **rare dérivé de l'épique** (3e étoile effacée, orange éclairci) en attendant le sien), étoiles comprises,
    `CarteJeu` place l'illustration et le nom dans leurs zones (`ZONE_IMG`, `ZONE_NOM`) ; Progrès : bandeau, **Défis de la semaine**
    (séances = rythme choisi + 2 tirés : km, nuits, mesures, XP, minutes), Ma collection, Tes records ; bandeau aussi sur l'Accueil et le récap
  - **cartes succès (cartes d'Axel dessinées par l'utilisateur, choix A : à côté des cartes d'exercices)** : `lib/succes.ts` (5 cartes,
    2 missions chacune, XP par mission ; textes de l'app corrigés là où la carte se contredisait : 1er sommet pour Explorateur, 3 records
    battus pour Inarrêtable, +10 % de volume par rapport à la 1re séance pour Force), images `assets/succes/` (`SUCCES_IMAGES`) ;
    `jeu.missions` (missions récompensées) et `jeu.nbRecords` ; `Log.sommet` (rando) ; `verifierSucces` (store/jeu, aussi au lancement :
    l'historique compte) → XP + toast par mission, fête avec la carte quand les 2 sont faites ; section « Tes succès » dans Progrès (`Succes.tsx`)
- [ ] **Randonnée (hors cahier des charges, maquettes de l'utilisateur, oct. 2026)** : **codée, publiée en EAS Update, à valider sur iPhone**
  - **5e onglet « Randonnée »** (`(tabs)/rando.tsx`, icône `rando`) : Axel randonneur, filtres (Facile, Modéré, Difficile, < 2 h, Vue
    panoramique, Chutes d'eau ; « Avec chien » de la maquette retiré faute de données fiables), Rando de la semaine (`randoSemaine`, selon le lundi),
    « À explorer », Rando libre ; fiche `/randonnee/[id]` (photo, distance, D+, durée, difficulté, profil approximatif `profilSentier`, carte
    satellite Apple Plans du secteur `CarteSentier` + « Itinéraire dans Plans », Ce que tu vas voir, Conseils d'Axel, météo au sommet
    **Open-Meteo** `useMeteo`) ; `/randonnee/en-cours` (carte satellite qui suit, sommet à mi-parcours, temps, distance, D+ fait / restant,
    altitude, FC, Pause, Terminer) ; `/randonnee/recap` (Sommet atteint si D+ ≥ 60 % du sentier, chiffres, profil mesuré, carte Explorateur,
    badges 1re rando / 500 m de D+ / Lève-tôt / 10 km, Partager)
  - `store/rando.ts` : GPS + altitude (dénivelé `denivele`, lissé, seuil 3 m), sinon marche simulée ; journal `type: 'rando'` (`dplus`, `rando`),
    XP 40 + 6/km + D+/25, calories MET 6 + montée, Apple Santé (HKWorkoutActivityType 24, distance marche), rappel VFC, territoires (vrai GPS)
  - 5 sentiers dans `data/randos.ts` (valeurs **indicatives des maquettes, à vérifier** avant la sortie), photos recadrées des maquettes
    (`data/randosImages.ts`, `assets/randos/`) ; cartes **Explorateur** `rando:<id>` (Légendaires, jamais tirées, gagnées au sommet ; collection 59)
  - **vrais sentiers « Près de toi »** (`lib/osm.ts`, `store/randosPres.ts`, cache `nea-randos-pres` 24 h / 10 km) : position, relations
    `route=hiking` nommées d'OpenStreetMap à 30 km (Overpass, 2 serveurs), 1,5 à 25 km, les 8 plus proches ; altitude du terrain sur 60 points
    (Open-Meteo `/v1/elevation`) → D+, profil, sommet ; tracé linéaire = aller-retour (distance doublée, profil en miroir) ; durée 4 km/h + 1 h / 600 m ;
    difficulté (facile < 6 km et < 250 m, difficile > 15 km ou > 700 m) ; **Suggestion du jour** (`suggestion` : niveau, récupération du jour) ;
    fiche avec la carte du tracé, « Itinéraire jusqu'au départ », mention © OpenStreetMap ; pas de carte Explorateur pour ces sentiers
    (Overpass bloqué dans l'environnement de dev : testé avec des réponses simulées, à valider sur iPhone)
  - **illustrations de l'utilisateur (oct. 2026)** : vraies photos des 5 sentiers (`<id>_grand.jpg` + vignette ; Montmorency sert aussi au point « Chute »),
    au style NÉA (voile chaud orange, ombres graphite, vignette : `python3 scripts/photo-sentier.py <photo> <id>`) ;
    scènes d'Axel en bandeau 16:9 (`DECO_IMAGES`) : salle (carte « Ta prochaine séance » le jour J), étirements (jours de repos),
    trail (Course avant le départ, à la place de la carte vide), sommet (carte « Rando libre »)
  - **14 sentiers** : + Mont Albert, Mont Jacques-Cartier, Ernest-Laforce, Pic Champlain, Sentier de la Statue, Pain de Sucre, Mont-Chauve,
    Le Centenaire, Mont Saint-Grégoire (CIME Haut-Richelieu, boucle Panorama + Carrière 2,4 km, 180 m, point « Ancienne carrière » `carriere`) (distances / D+ / durées des fiches des parcs, altitudes approximatives) ; **galerie** « Photos du sentier » (`GalerieSentier`,
    visionneuse plein écran) et « Ce que tu vas voir » avec les vraies photos du sentier (`galerie`, `imageVoir` dans `randosImages.ts`) :
    photos libres de **Wikimedia Commons** teintées au style NÉA, crédit auteur + licence affiché (photo, visionneuse, héros `creditPrincipal`)
  - **rando sur la montre (build 19)** : 4e activité « Randonnée » (`TypeActivite.rando`, `SortieVelo(rando:)`, HKWorkoutActivityType
    `.hiking`) : GPS, D+ au baromètre (`CMAltimeter`, seuil 3 m ; altitude GPS sans baromètre), altitude, sommet (60 % du D+ du sentier),
    bilan ; « Ouvrir sur la montre » sur la fiche (`BoutonRandoMontre`, `ouvrirRandoSurMontre`, `rando` dans l'état) → « Ma rando · Liée à
    l'iPhone » (`BlocMaRando`, `MaRandoView`) ; la montre renvoie `sport: 'rando'` + `dplus`, `altMax`, `sentier` → `recevoirRando`
    (journal, XP, sommet, carte Explorateur `gagnerExplorateur`, territoires) ; récap `/activite` avec D+
  - reste : liste validée, photo au sommet
- [ ] **Ajouter une activité (hors cahier des charges, demandé par l'utilisateur, oct. 2026)** : **publié en EAS Update, à valider sur iPhone**
  - écran `/ajouter` (bouton « + » de l'onglet Programme, `EnTete`) : **musculation libre** (exercices de la bibliothèque, séries reps × kg,
    0 kg au poids du corps ; aussi « Noter mes séries » de la fiche exercice → `/ajouter?exo=<id>`, ex. tractions), **47 autres sports**
    (`lib/sports.ts`, icônes au trait orange `IconeSport` (pas d’emojis) : raquettes, équipe, combat, eau, glisse, forme, plein air ; MET du Compendium, intensité ×0,75 / 1 / 1,25, `hk` =
    HKWorkoutActivityType), lien vers les séances guidées ; durée, aujourd'hui / hier
  - `store/activites.ts` : journal (`type: 'sport'` + `sport`, ou `muscu` + `libre`), XP (sport 20 + min/3, libre 30 + 2/série, 70 max),
    quête « séance » (aujourd'hui), carte récompense (store/jeu), Apple Santé (`enregistrerEntrainement` + `hk`), cercles et série
  - **sport en direct** (« Lancer en direct » sur la fiche d'un sport) : `store/sportLive.ts` (chrono, FC de l'Apple Watch via `suivreMontre`
    sinon cœur simulé selon le MET × intensité, pause, intensité modifiable) ; écran `/sport-en-cours` (durée, BPM, zone, kcal, BPM moyen / max,
    Pause, Terminer, Abandonner) ; bandeau « Tennis en cours · 12:34 · ♥ 138 » au-dessus des onglets (`TabBar`) ; notifications : « Tennis en
    cours » au départ (`nea.sport`), rappels posés d'avance quand NÉA passe en arrière-plan (10 → 120 min, annulés au retour), bilan à la fin ;
    toucher → `/sport-en-cours` (action `sport`) ; enregistré dès 1 min avec FC moyenne / max (`enregistrerSport(…, fc)`)
  - **Activité en direct (build 24)** : écran verrouillé + Dynamic Island (`targets/widgets/SportActivite.swift`, `SportActiviteWidget` :
    pastille orange au symbole SF du sport `symboleSport`, chrono qui défile seul `Text(timerInterval:)`, ♥ BPM, kcal ; toucher → `nea://sport-en-cours`) ;
    module `ActiviteSport.swift` (`demarrerActivite`, `majActivite` toutes les 5 s au premier plan, `finActivite` : état « Terminé » 4 min, ou retiré
    à l'abandon) ; `NeaSportAttributes` défini à l'identique des deux côtés ; `NSSupportsLiveActivities` dans `app.json`
  - **Moments NÉA sur l'écran verrouillé (maquettes de l'utilisateur, build 26)** : Activité en direct générique `MomentActiviteWidget`
    (`targets/widgets/MomentActivite.swift`, `NeaMomentAttributes` : type, titre, symbole SF, image ; état : `fin` (compte à rebours) ou `valeur`,
    `sous`, `finTexte`) ; icône orange + NÉA, titre, grand chiffre, phrase, Axel à droite fondu dans le noir ; Dynamic Island ;
    module `ActiviteMoment` (`demarrerMoment(json)`, `finMoment(type)`, un moment à la fois) ; `store/moments.ts` (`verifierMoments` à l'ouverture,
    au retour et chaque minute) : **« L'heure de ralentir »** (heure avant `nset.bedT`, `axel_dodo`, notification 30 min avant),
    **« Ta séance approche »** (15 min avant 18 h un jour de séance non faite, « Haut du corps · 35 min. », `axel_seance`, notification à 17 h 45),
    **« Une pause pour toi »** (écran **`/respirer`** : 1 min, cercle inspire 4 s / expire 6 s, Axel en méditation `DECO_IMAGES.pause`, coche
    « Prends 2 min pour souffler » + 5 XP ; aussi bouton « Respirer 1 min » des notifications ; `axel_pause`), **« Objectif atteint ! »** (pas du jour
    d'Apple Santé `pasDuJour` ≥ 10 000, 1 fois par jour, affiché 1 h, `axel_pas`) ; images recadrées des maquettes dans `targets/widgets/images/`
- [ ] **Partie Sommeil + réveil de l'iPhone (maquettes de l'utilisateur, oct. 2026, build 26)** : **codée, à valider sur iPhone**
  - **`/sommeil`** (hub ; l'ancien écran devient **`/nuits`** « Mes nuits », ouvert par « Voir mes nuits », les stats de Progrès et `?ajout=1`) :
    « Ce soir · Coucher à 23:15 · Objectif · 8 h » (coucher = réveil − objectif, Axel qui dort `DECO_IMAGES.dodo`), Réveil →, Rappel du coucher
    30 min avant (bascule `nset.bed`), « Ta routine du soir » : Respiration 3 min (`/respirer?min=3`), Sons apaisants au choix (feuille :
    Vagues lentes, Nuit calme, Bruit doux ; la pluie a été retirée, jugée affreuse ; choix gardé `nea-sons`), Commencer ma nuit
    (`commencerNuit`, **aucun son lancé d'office**, ni par la montre) → `/nuit`, Journal du sommeil, Voir mes nuits
  - **`/reveil`** « Ton réveil » : roue heures / minutes (pas de 5), Répéter (jours), Son (Réveil doux au marimba, Classique = bip-bip
    arrondi, Lever du soleil, Sonnerie de l'iPhone ; aperçu de 8 s `ecouterSonnerie`), Vibration, « 23:15 → 07:15 · 8 h au
    lit prévues » (touche → objectif 6 à 10 h), Enregistrer (`reglerReveil` : `reveil`, `objectifSommeil`, et `nset.wake` / `nset.bedT`), Désactiver
  - **vrai réveil** : `modules/nea-montre/ios/ReveilAlarme.swift` = **AlarmKit** (iOS 26+, lien faible, `NSAlarmKitUsageDescription`) : alarme
    plein écran qui sonne même en silencieux, hebdomadaire, son choisi du bundle `reveil_doux|classique|soleil.wav`
    (plugin expo-notifications `sounds`, 28 s, volume qui monte ; `scripts/generer-sons.py` génère aussi `nuit_*.wav`), **build 30+** ;
    `store/reveil.ts` (`programmerReveil`) sinon **repli** en notifications hebdomadaires `nea.reveil.<jour>` avec le même son
  - **`/nuit`** mode nuit : Axel qui dort (`DECO_IMAGES.nuit`), l'heure en grand, « Réveil à 07:15 », son apaisant choisi (volume, pause, arrêt 15 / 30 / 45 /
    60 min / sans, fondu 20 s), Modifier le réveil, Terminer la nuit (≥ 3 h → `/nuits?ajout=1`) ; `store/sons.ts` (expo-audio, boucles
    `assets/sons/nuit_*.wav` générées, arrière-plan + mode silencieux, `enableBackgroundPlayback`)
  - **`/notes-soir`** « Notes du soir » (Habitudes, Bien-être, Routine : 12 étiquettes `TAGS_SOIR` avec icônes `IconeNote`, note libre) →
    `notesSoir` du profil ; **`/journal-sommeil`** (notes + score de la nuit suivante) ; `lib/reveil.ts` (fonctions pures)
  - **Sommeil sur la montre (maquettes de l'utilisateur, build 27)** : `targets/watch/Sommeil.swift`, menu « Sommeil » de l'accueil : **Sommeil**
    (Axel qui dort `ax_dodo`, « Dans 30 min · Coucher à 23:15 », Réveil →, Préparer ma nuit, Cette nuit →), **Réveil** (heures / minutes à la
    couronne, vibration, Enregistrer → iPhone `reveil` → `reglerReveil` + `programmerReveil`), **Nuit** (l'heure, « Réveil à », son apaisant de
    l'iPhone (nom envoyé dans `sommeil.son`, build 30) : lecture / pause et volume à la couronne → `pluie`, Terminer → `nuit`), **Cette nuit** (durée endormi, barre des phases profond / cœur /
    paradoxal, VFC nocturne, FC au repos lus dans Apple Santé par la montre `SommeilSante`, sinon la nuit de l'iPhone ; « Mon ressenti » →
    `ressenti-nuit` : qualité 2 à 5 de la nuit, créée si absente) ; `etat.sommeil` (réveil, coucher, vibration, nuit en cours, pluie) ;
    messages directs `envoyerDirect` (sendMessage si l'iPhone est joignable, sinon file d'attente, sauf la pluie)
  - **refonte complète de la montre (maquette en 12 écrans, build 29)** : **Accueil** (« Bonjour … », anneaux Récup. / Effort `AnneauChiffre`,
    prochaine séance avec bouton lecture `CarteProchaine`, raccourcis Programme · Dehors · Sommeil, puis Ma séance / Ma rando et Plus) ;
    **Programme** (`ProgrammeView` : semaine n / N en traits d'après `progres.programme`, séances, Voir la séance) ; **Séance** (`DetailView` :
    exercices « 3 × 10 », « + N exercices », Démarrer) ; **Répétitions** (« Série 2 / 3 », « 8 / 10 », charge et FC en `Puce`, Comptage auto,
    **Valider la série** = `validerSerie`, « Corriger ») ; **Récupération** (anneau qui se vide, prochaine série, Passer le repos) ; **Dehors**
    (`DehorsView` : Course, Vélo, Randonnée) ; **Course / Vélo** (petite carte du tracé, chrono, km, allure 5′47″ ou km/h, Pause) ; **Randonnée**
    (relief `ax_rando_terrain`, « Sommet dans 1,2 km », D+, durée, Pause) ; **Ton état** (`RecupView` : récupération /100, VFC, repos, Ajouter
    mon ressenti) ; **Sommeil** (coucher prévu en grand, Réveil, Commencer ma nuit) ; **Tes progrès** (hexagone `Medaille`, niveau et XP, meilleure
    série, cartes, `DefisView`) ; **Coach** (tête `ax_coach`, En forme / Fatigué / Stressé, micro → dictée envoyée au coach, Changer de coach) ;
    `progres` reçoit `meilleureSerie`, `cartes`, `defis`, `programme`
- [ ] **Séance à la maison + Axel Enragé (hors cahier des charges, demandés par l'utilisateur, oct. 2026)** : **publiés en EAS Update, à valider sur iPhone**
  - **séance de la semaine à la maison** : segmenté « Salle de sport · À la maison » sur le détail d'une séance du plan (`seance/[jour]`) et pastille
    « Faire à la maison » sur la carte « Aujourd'hui » du Programme ; `maison` du profil (par `addedKey`, valable la semaine) ; `planMaison` =
    `buildPlan` avec `gear: 'maison'` (même découpage, mêmes jours, poids du corps + haltères ; `buildPlan` inchangé) ; `sessionForDay` rend
    la version maison (`maison: true`) ; `semaineDe(st)` remplace les semaines construites à la main (notifs, coach, montre, moments)
  - **Axel Enragé actif par défaut, tous les jours (6 nov. 2026, demande de l'utilisateur)** : `enrageActif(nset)` (absent = activé, coupé seulement
    par `enrage: false`) ; jours de séance 9 h (`matin`), 12 h 30 (`midi`), 16 h (`aprem`), 19 h 30, 21 h + série en danger 20 h 30 ; jours de repos
    10 h et 17 h 30 (`jourOff`, pousse à marcher) ; 3 jours d'avance (`JOURS_ENRAGE`, limite iOS de 64 notifications), reprogrammé à chaque changement
    du journal donc silence le jour même dès qu'une activité est faite ; autorisation des notifications demandée à la fin de l'onboarding (« Découvrir
    mon programme ») et une fois au lancement pour les profils qui ne l'ont jamais vue ; 123 messages ; **publié en production (6 nov. 2026)** avec l'onboarding viral et les cartes d'exercices centrées
  - **Axel Enragé** (`lib/enrage.ts`, opt-in, Profil → « Axel Enragé 😤 » → Mode Sans excuses, `nset.enrage` / `enrageNiv`) : 3 niveaux Taquin /
    Vénère / Sans pitié, 69 messages (séance 19 h 30, relance 21 h, série en danger 20 h 30, absence 3 et 5 jours à midi, retour en bannière) ;
    jamais sur le corps ni le poids, pas de gros mots ; rien si une activité est faite le jour même ; nuit en surcharge (`bilanCoeur`) → message
    calme ; `programmerEnrage` dans `reprogrammer()` ; « Me faire secouer maintenant » = exemple en bannière
- [ ] **Avant la sortie (oct. 2026)** : **publié en EAS Update, à valider sur iPhone**
  - **gel de série** (`lib/gel.ts`, comme Duolingo) : un jour de séance manqué (jour prévu par `DAYSPOS`) est gelé tout seul à l'ouverture
    (`verifierGels`, store/jeu, au lancement et au retour) s'il sauve une série d'au moins 2 jours ; fête « Série sauvée ! » ; 1 gel au départ,
    +1 tous les 7 jours de série (`gagnerGel`, `gelPalier`), réserve 2 (3 avec NÉA Plus) ; `jeu.gels` / `gelsUtilises` ; `streak` du prototype
    inchangé : `serie(e)` / `serieAvecGels` lui donnent les jours gelés comme des jours actifs (boosts, XP, Ligue, montre, succès, Axel) ;
    carte 🧊 dans Progrès → Parcours
  - **valeurs estimées** : « VFC est. », « Valeurs estimées (sans capteur) » / « FC : Apple Watch · VFC estimée » (`LivePills`), « FC estimée »
    et « VFC estimée » dans le récap, « ms de VFC (estimée) » de la mesure d'1 min
  - **coach illimité pour NÉA Plus côté serveur** : `abonne()` lit le droit `plus` chez RevenueCat (`GET /v1/subscribers/<id du compte>`, secret
    `REVENUECAT_SECRET_KEY` de la fonction `coach`), plafond 100 messages / jour ; sans secret : 3 messages pour tous
  - **révocation Apple à la suppression du compte** (règle 5.1.1(v)) : `revoquerApple` (store/compte) redemande un code à Apple si le compte a
    une identité Apple, puis fonction Edge **`revoquer-apple`** (code → jeton → `/auth/revoke`, JWT ES256 avec `jose`) ; à faire : clé
    « Sign in with Apple » (developer.apple.com → Keys) et secrets `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY`, déployer la fonction
- [ ] **Mascotte NÉA (planche de l'utilisateur, oct. 2026)** : 5 expressions détourées du fond jaune (`assets/mascotte/` : face, motive, fatigue,
  fier, boude ; `MASCOTTE_IMAGES` de `data/images.ts`, `ExpressionMascotte` dans `lib/enrage.ts`) ; `expressionEnrage(moment, niveau)` : fière
  (Taquin), bras croisés (Vénère / Sans pitié), motivée (série, retour), fatiguée (repos) ; `Notif.masc` → la mascotte remplace l'icône dans la
  bannière et la liste des notifications ; tête de la section Axel Enragé du Profil ; **partout** : accueil `bienvenue` (remplace la vidéo
  d'Axel, flotte avec Reanimated), « Ton programme est prêt » (fière), toutes les fêtes (`Fete.mascotte`, motivée par défaut à la place du
  coach), listes vides (`MascotteVide`, components/app/Mascotte.tsx), **image jointe aux notifications du téléphone** (`store/pieceJointe.ts` :
  PNG `notif_*.png` copié dans le cache à chaque fois, `planifier(expr, …)` dans `reprogrammer` et Axel Enragé) ; **build** : moments de
  l'écran verrouillé (`targets/widgets/images/axel_*.png` : dodo → fatiguée, séance → motivée, pause → de face, pas → fière) et notifications
  de la montre (`ax_*` : énergique / séance → motivée, détendu / stable → de face, fatigue / dodo → fatiguée, stressé → bras croisés, forme →
  fière) ; les coachs (dont Axel) et les scènes illustrées (salle, étirements, course, sommet, méditation, sommeil) restent ; reste : son nom
- [x] **1re version App Store (7 oct. 2026)** : **Amis, Équipes et Territoires masqués** (`lib/fonctions.ts` : `AMIS`, `EQUIPES`, `TERRITOIRES` à `false` ;
  le code reste, seuls les accès sont cachés : Ligue (niveau, boosts, Turbo, quêtes, sans classement ni ajout d'ami), Sorties, Progrès, récap rando, paywall, textes d'autorisation de position,
  description de la fiche) ; confidentialité de l'app publiée (8 types, fonctionnalité de l'app, liés, sans suivi) ; coordonnées et notes de
  vérification (fr) ; 5 visuels iPhone refaits (titres et mascotte des maquettes de l'utilisateur + vrais écrans de l'app exportée en web) ;
  **build 1.0.0 (34)** de production attaché à la version (canal `production` : les mises à jour EAS de l'app publiée vont sur la branche `production`) ;
  les 1ers abonnements ne peuvent pas être ajoutés par l'API (`FIRST_SUBSCRIPTION_MUST_BE_SUBMITTED_ON_VERSION`) : à cocher sur la page de la version
  (« Ajouter pour vérification » sur chaque abonnement, dans le même brouillon) ; copyright « 2026 Louis Leperlier » ; en-tête et image des résultats
  de recherche faits (3840 × 1646, 3840 × 2560) ; **soumis à la vérification d'Apple le 7 oct. 2026 à 13 h 38** (app 1.0.0 (34) + groupe NÉA Plus
  + 3 abonnements, soumission 1bcc5045-8b61-46d2-b1e9-fc553dfc1733) ; vérification accélérée accordée ; **refus du 13 oct.** (guideline
  abonnements : pas de lien EULA dans la fiche) → liens « Conditions d'utilisation (CLUF) » (EULA standard d'Apple), conditions et confidentialité
  ajoutés à la description, **resoumis le 13 oct.** ; **approuvée le 15 oct. 2026 : en vente sur l'App Store** (READY_FOR_SALE, 3 abonnements APPROVED, https://apps.apple.com/app/id6816691008) ; DSA (UE) : justificatif d'adresse demandé par Apple, envoyé par l'utilisateur
- [ ] **Yoga (hors cahier des charges, demandé par l'utilisateur, oct. 2026)** : **publié en EAS Update (preview), à valider sur iPhone**
  - choix validés : **30 séances prêtes**, **toutes gratuites**, images des postures générées par l'utilisateur (prompt et liste dans
    `docs/yoga-images.md`, fichiers `<id>.png` → `assets/yoga/<id>.webp` + `YOGA_IMAGES` de `data/yogaImages.ts` ; sans image : lotus `IconeSport`)
  - `data/yoga.ts` : 40 postures (nom, sanskrit, zones, niveau, deux côtés, 3 consignes, souffle, version plus douce) et 30 séances (objectif
    Débuter / Matin / Souplesse / Dos / Équilibre / Force / Récupération / Détente / Sommeil, niveau, style Hatha / Vinyasa / Yin / Doux, étapes
    `[posture, secondes]`) ; `lib/yoga.ts` : étapes jouées (deux côtés dédoublés), durée (+ 5 s de transition), séance du moment (matin / soir / du jour)
  - 5e rubrique **Yoga** de l'onglet Programme (`(tabs)/yoga.tsx`, rubrique « Programme » renommée **« Plan »** pour tenir sur une ligne) :
    séance du moment, filtres, liste, « Les 40 postures » (`/yoga/postures`) ; fiche `/yoga/[id]` (déroulé, fiche posture `PostureSheet`) ;
    **lecteur guidé** `/yoga/en-cours` (préparation 5 s puis tenue, côté droit / gauche, minuteur, consignes, souffle, à suivre, temps restant,
    pause / précédente / suivante, vibration à chaque changement, écran gardé allumé `expo-keep-awake`) ; bilan « Namasté » → `enregistrerSport('yoga', …, titre)`
    (journal, XP, quête, carte, Apple Santé HKWorkoutActivityType 57)
- [ ] **Bilan du jour de l'Accueil (maquette de l'utilisateur, 15 oct. 2026)** : **publié en EAS Update (preview + production, sans le Yoga : `YOGA = false` dans `lib/fonctions.ts`), à valider sur iPhone**
  - remplace les grands anneaux Récupération / Effort (utile sans Apple Watch) : `components/app/Bilan.tsx` + `lib/bilan.ts` ;
    **Énergie** (check-in : Épuisé → Au top, 5 segments, « Ton ressenti · 9 h 12 », Modifier mon ressenti), **Activité** (minutes et
    activités du jour tirées du journal, barres L → D de la semaine, « Enregistrée dans NÉA » / « Avec ton Apple Watch »), ligne
    **Sommeil / Courbatures** (check-in), **message du coach** (check-in à faire, séance faite, journée en douceur si énergie ≤ 2,
    courbatures ≥ modérées ou mauvaise nuit, sinon motivation du jour), **prochaine séance** (titre « Push » + « Pecs, épaules, triceps »
    tiré de « Push : … » ou des groupes, pastille Aujourd'hui / Demain / jour, Voir la séance), **cartes à découvrir** (`cartes`, à ouvrir
    sinon CARTES − possédées)
  - check-in `RessentiSheet` (3 questions) → `ressentis` du profil (sauvegardé avec le compte, 60 max, jour **local** `jourLocal`) ;
    ordre par défaut : bilan, coach, séance, cartes, NÉA Plus, Ta journée (Sommeil et VFC masqué) ; `cartes` ajoutée aux ordres déjà
    personnalisés ; icônes `diag`, `cadeau`, `biceps` ; anneaux de la montre inchangés
- [ ] **Note App Store (demandée par l'utilisateur, 15 oct. 2026)** : `lib/note.ts` (après 3 activités, puis tous les 120 jours au plus) +
  `store/note.ts` (`proposerNoteSiBon` au retour sur l'Accueil, fenêtre native `expo-store-review`, chargée seulement si le module natif
  `ExpoStoreReview` existe : **build 35+**, rien sur le build 34) ; `noteDemandes` du profil ; Profil → Aide → « Noter NÉA » (lien
  `?action=write-review`, marche dès maintenant)
- [ ] 12. Analytics, polish, accessibilité, performance
- [ ] 13. TestFlight + App Store

## Structure

```
src/
  app/              routes Expo Router (un fichier = un écran, _layout = navigateur)
    bienvenue.tsx   accueil (vidéo d'Axel)
    onboarding/     prenom, objectifs, niveau, lieu, rythme, profil, sante, coach (8 écrans) + preparation + pret
    (tabs)/         accueil.tsx, programme.tsx (?vue=calendrier), velo, rando.tsx (Randonnée), progres.tsx (+ Ligue dessous), coach.tsx, ligue.tsx (Ligue seule), profil + barre à 4 onglets
    seance-en-cours séance guidée (séries, reps, minuteur, repos, FC simulée) puis récap
    seance/[jour]   détail d'une séance de la semaine · catalogue/[id] : séance prête · plan/[id] : programme
    (tabs)/velo     onglet Vélo (extérieur / stationnaire, carte, historique)
    chat.tsx        discussion avec le coach IA · plus.tsx : paywall NÉA Plus (?suite=compte dans l'onboarding)
    seances.tsx     toutes les séances prêtes (?lieu=) · exercices.tsx : bibliothèque des 50 exercices
    notifications   liste des notifications · sommeil.tsx : Sommeil (?ajout=1 ouvre la saisie de la nuit)
    sommeil.tsx     Sommeil (nuits, score, VFC nocturne) · recuperation.tsx : mesure de récupération d'1 min
    activite.tsx    récap d'une activité (montre) : FC d'Apple Santé, zones · personnaliser.tsx, widgets.tsx
    randonnee/      [id] fiche d'un sentier, en-cours, recap · cartes/ : collection, ouvrir
    territoires.tsx carte des territoires conquis (hexagones), classements quartier / ville, règles
    reglages.tsx    « Modifier » du calendrier · design.tsx : écran de vérification du design system
    compte.tsx      création de compte / connexion (?onb=1 en fin d'onboarding, ?mode=login|signup)
    (tabs)/profil   onglet Profil · legal/[doc] : conditions, confidentialite
  components/ui/    design system (Text, BigNumber, Button, Card, SelectableCard, Segmente, Icon, Glow, RadialBackground, Toast, Screen)
  components/app/  TabBar, Sheet, ExerciceSheet, DemoSheet, PlanifierSheet, ZoneBar, LivePills, Recap, Coeur (courbe FC, zones),
                    Detail (en-tête, hero, tags…), Rows, CoachFace, Kcal, Thumb, Lvl (hexagone du niveau), confirmer,
                    BarresVFC, NuitSheet, NotifSheet, NotifBanniere, AbonnementSheet, ouvrirPlus, Carte (.web : SVG du prototype), CarteVide, lancerSortie,
                    Cercles (anneaux Bouger / Exercice / Sommeil / Récupération, BilanDuJour), Reperes, MotDePasseSheet, Ligue (écran de la Ligue), EnTete (titre + segmenté d'un onglet)
  components/onboarding/  ObScaffold (barre 1/8…8/8), choix (.goal, .big2, .chip, .opt, .hq, .ackb, .warn), ordre des étapes
  lib/plan.ts       buildPlan et calculs (portage fidèle du prototype, fonctions pures)
  lib/semaine.ts    semaine, séances du catalogue ajoutées (catSession, sessionForDay, nextSession)
  lib/charges.ts    charge conseillée (loadFor), itemLine, zone de reps · lib/xp.ts : série, niveaux, rangs, boosts, quêtes
  lib/coeur.ts      FC et VFC simulées (Coeur.tick, rmssd, zone), hrStats · lib/premium.ts : accès NÉA Plus
  store/profil.ts   état utilisateur Zustand sauvegardé (AsyncStorage, clé nea2) + usePlan(), useSemaine(), addXp, quest, addLog
  store/seance.ts   séance en cours (non sauvegardée), mises à jour immuables (React Compiler)
  store/compte.ts   compte Supabase : inscrire, connecter, deconnecter, supprimerCompte, sauvegarde auto de l'état (+ joueur de la Ligue)
  store/coach.ts    envoi d'un message au coach (fonction Edge ou secours) · lib/coach.ts : accueil, secours, quota, résumé du profil
  store/notifs.ts   horloge des notifications, bannière, ouverture, notifications du téléphone · lib/notifs.ts : réglages, textes, échéances
  store/velo.ts     sortie vélo en cours (non sauvegardée) · lib/velo.ts : distance, tracé, parcours simulé, calories, XP
  store/mesure.ts   mesure de récupération en cours (non sauvegardée) · lib/sommeil.ts : score de nuit, VFC de référence, récupération
  store/ligue.ts    Ligue en ligne (non sauvegardée) : code ami, amis, équipe, classement ; RPC de supabase/ligue.sql
  lib/ligue.ts      semaine de la Ligue : lundiISO, xpSemaine (myWeekXp), actifSemaine, actifsEquipe (teamActiveN)
  lib/supabase.ts   client Supabase (session : lib/stockage.ts via expo-sqlite, stockage.web.ts dans le navigateur)
  theme/            tokens : couleurs, dégradés, zones cardio, typo système, rayons, glow
  data/             données statiques extraites du prototype (typées, voir « Données »)
assets/
  exercices/        50 illustrations <id-exercice>.webp
  coachs/           <coach>_corps.png (mascotte entière) et <coach>_tete.webp (avatar)
  deco/             podium, poses d'Axel, vidéo d'accueil v_axel.mp4
  images/           icône et écran de démarrage
docs/               cahier des charges
prototype/          nea-app.html (référence) + LISEZMOI des données
supabase/           schema.sql, ligue.sql, coach.sql, territoires.sql (SQL Editor) · functions/coach (fonction Edge, exclue du tsc et du lint de l'app)
targets/watch/      app Apple Watch (SwiftUI) · targets/watch-widgets : complications du cadran · modules/nea-montre : liaison WatchConnectivity (module Expo local)
scripts/            verifier-donnees.ts, comparer-plan.ts (+ prototype-plan.cjs)
```

Alias d'import : `@/…` → `src/…`, `@/assets/…` → `assets/…`.

## Données (`@/data`)

Générées depuis `NEA-donnees-et-images.zip`, identiques aux constantes du prototype (clés d'origine conservées).

| Export | Prototype | Contenu |
|---|---|---|
| `COACHES` | `COACHES` | 4 coachs (Blaze et Rex retirés) |
| `EXERCICES` | `EXL` + `NAMES` | 50 exercices |
| `SEANCES`, `SEANCES_GRATUITES` | `CAT`, `FREE_WK` | 41 séances, 3 gratuites |
| `PROGRAMMES` | `PROGS` | 3 programmes par coach (12) |
| `TEMPLATES`, `SPECIAL`, `DAYSPOS` | `TPL`, `SPECIAL`, `DAYSPOS` | modèles de séance pour `buildPlan` |
| `GROUPES`, `MATERIEL`, `LIEUX`, `GEAR`, `GOALS`, `GOALF` | `GRP`, `EQN`, `LIEUX`, `GEAR`, `GOALS`, `GOALF` | référentiels |
| `HEALTH_QUESTIONS` | `HQ` | questionnaire santé |
| `PLANS` | `PLANS` | offres NÉA Plus |
| `QUESTS`, `RANKS` | `QUESTS`, `RANKS` | ligue |
| `EXERCICE_IMAGES`, `COACH_IMAGES`, `DECO_IMAGES`, `VIDEO_ACCUEIL` | — | images dans `/assets` |

Les exercices d'une séance gardent le format du prototype `id:séries:reps:repos` (`SeanceExercice`).
Vérifier l'extraction : `npm run verifier-donnees` (4 / 50 / 41 / 12 + une image par coach et par exercice).

## Logique (`@/lib/plan`)

`buildPlan`, `recoCoach`, `estMin`, `exKcal`, `sesKcal`, `progWeek`, `progFactor`, `hrMax`, `catSession`, `loadFor`,
`streak`, `lvlInfo`, `rankOf`, la FC simulée (`HR.tick`, `rmssd`, `zone`), `hrStats`, les quêtes du jour et le sommeil (`sleepScore`,
`lastNight`, `baseHrv`, `recovStatus`, `hm`) sont portés **à l'identique** du prototype.
Toute modification doit garder `npm run comparer-plan` à 0 différence : ce script exécute le code d'origine
de `prototype/nea-app.html` et compare : buildPlan sur 3 888 profils, loadFor sur ~92 000 exercices, catSession sur
les 41 séances × 3 intensités × 4 poids, streak, lvlInfo, 40 × 400 s de FC simulée (même suite aléatoire), 730 jours de quêtes,
le sommeil, le vélo (hav, proj) et les notifications dues (notifTick).
`src/lib/*` n'importe pas `@/data` (qui charge les images) pour rester exécutable avec Node.

## Design system

- Toujours passer par `@/theme` (jamais de couleur en dur dans un écran).
- Polices : police système ; `<Text weight="semibold">` etc. ou `...fonts.semibold` dans un style (`fonts.*` = `fontWeight`).
- Cartes radius 20 sans bordure, boutons pilule hauteur 52 (principal rose plein), sélection = bordure rose.
- Couleurs ponctuelles du CSS du prototype dans `ui` (`@/theme`) ; `mix()` et `alpha()` pour `color-mix`.
- Lueurs : `<Glow>` (dégradé radial SVG) ou `<RadialBackground>`, jamais de `textShadow` coloré (rectangle sur iOS).
- Avec le React Compiler, ne jamais modifier un objet d'état en place (il ne serait pas redessiné) : copies immuables, valeurs simples en props.
- Grands chiffres (poids, âge, FC, compte à rebours, prix du paywall…) : toujours `<BigNumber value unit>`. Jamais de `Text` de grande taille imbriqué dans un `Text` plus petit ni de `lineHeight` inférieur à la taille de police : sur iOS, le haut des chiffres est rogné.

## Commandes

```bash
npm install
npx expo start            # puis scanner le QR code avec l'iPhone (Expo Go)
npx tsc --noEmit          # typecheck
npx expo lint             # lint
npx expo install <pkg>    # toujours utiliser ceci pour ajouter une dépendance
```

## Build iOS (TestFlight)

Bundle ID `com.neacoach.app`. `eas.json` : profils `preview` (canal preview, TestFlight) et `production`, numéro de build géré par EAS.
`scripts/build-ios.sh` lance le build sans ordinateur : les identifiants Apple viennent des variables d'environnement listées dans le script.
L'app TestFlight télécharge les mises à jour `eas update --branch preview` comme Expo Go (même `runtimeVersion`) : un nouveau build
n'est nécessaire que si on ajoute un module natif. Ne jamais créer `ios/` à la main (`npx expo prebuild` sert seulement à vérifier).
Premier build : EAS refuse de créer les identifiants Apple en non interactif ; certificat de distribution (8DJK33Q58J, jusqu'au 29/09/2027)
et profil App Store (742RA248D9) créés via l'API App Store Connect, utilisés en `credentialsSource: local` (fichiers hors git), puis
`eas submit` avec `ascApiKeyPath`/`ascApiKeyId`/`ascApiKeyIssuerId` temporaires dans le profil d'envoi (`ascAppId` 6816691008 dans `eas.json`).
Pour les builds suivants : téléverser ce certificat et ce profil sur EAS (`eas credentials`, interactif) ou les recréer.

## Publier pour tester dans Expo Go (EAS Update)

Projet EAS : `@leaderprinces-team/nea`. `runtimeVersion` = `exposdk:57.0.0` pour qu'Expo Go (SDK 57) puisse ouvrir les mises à jour.
Nécessite `EXPO_TOKEN` dans l'environnement (jamais dans le code ni dans git).

```bash
npx eas-cli@latest update --branch preview --environment preview --platform ios --non-interactive --message "…"
```

Ouvrir dans Expo Go : `exp://u.expo.dev/<projectId>/group/<updateGroupId>` (ou QR code « Preview » sur la page de la mise à jour dans le tableau de bord EAS).

`--environment` fait ignorer le `.env` local : les valeurs publiques Supabase ont donc un secours dans `src/lib/supabase.ts`.
Après chaque publication, vérifier : `strings dist/_expo/static/js/ios/*.hbc | grep -c aqmojycbnaotxrrcvxdr` (doit valoir 1).

Lancer typecheck et lint avant de considérer une tâche terminée.

@AGENTS.md
