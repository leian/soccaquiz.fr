# ACCUEIL-001 — proposition A+C (20/12/2026)

Choix de Yan : combiner A (parcours en images) et C (démonstration d'abord). Maquette à valider avant publication. Le haut de page montre l'ajout d'une leçon et une question de démonstration jouable ; la suite présente les trois étapes, les deux espaces et les six groupes. Le mini-quiz statique ne remplace pas le moteur et n'effectue ni appel réseau, ni stockage.

## Sources des visuels
- Logo officiel déjà présent dans ce dépôt.
- Captures de vrais écrans en recette simulée, profils fictifs : `06-lecons-ajoutees.png`, `10-11-revisions.png`, `14-progres.png`, [PLAQUETTE-001, PR #183](https://github.com/leian/UNIVERSALQUIZ/pull/183), artefact [CI #203](https://github.com/leian/UNIVERSALQUIZ/actions/runs/50602568489). Captures sans retouche ; exemple collège avec décoration saisonnière. À remplacer par une nouvelle recette neutre avant publication si Yan le demande.
- Mascottes officielles : `docs/themes/{petits,lecteurs,explorateurs,college,lycee-gothique,parent}-f/accueil.webp`, dépôt leian/UNIVERSALQUIZ, main lors de la préparation. Les six visuels sont repris sans modification ; aucun nouveau crédit inventé.
- Schéma `docs/illustrations/fleur-en-coupe.svg`, original du catalogue ; V2 : adaptation du fichier du site pour supprimer les flèches et ronds de légendage inutilisés dans ce QCM, sans changer l’anatomie ni la source du catalogue. Voir [crédits du catalogue](https://github.com/leian/UNIVERSALQUIZ/blob/main/docs/illustrations/credits.html) et [source](https://github.com/leian/UNIVERSALQUIZ/blob/main/docs/illustrations/fleur-en-coupe.svg). Crédit précis par élément à contrôler avant publication ; pas de nouvelle licence attribuée.

## Recette
- Syntaxe JS OK ; scénarios bonne/mauvaise réponse, correction et rejouer avec contrôle de focus en DOM simulé.
- Identifiants HTML uniques, ancres locales, images et attributs alt vérifiés ; budget assets ajoutés 358 670 octets (hors logo existant).
- CSS responsive conçue pour mobile/tablette/desktop, mais Chromium local absent : rendu, accessibilité clavier réelle, tailles 320/390/768/1440, contraste WCAG, Lighthouse, liens réels, appareils physiques restent à contrôler. Pas de score Lighthouse revendiqué.
- Route de connexion, aide, politique FR/EN, contact, licence conservés ; aucune modification d'OAuth, des données familles, du fichier CNAME ou de la console. Lien « Mon espace » vers la route de connexion actuelle (pas de nouvelle route enfant).
- Aucune publication en production ni fusion avant accord explicite de Yan. La branche preview est un environnement de test séparé.

## V2 ergonomique — 20/12/2026
- Démo avancée dans le hero mobile ; captures agrandissables et regroupées en trois étapes, navigation mobile visible, accès Google clarifiés, mascotte dans le repère du compte parent. Correction et reprise dans une zone réservée (hauteur stable). Charte, routes et fonctionnalités préservées.
- Captures supplémentaires strictement issues de [PLAQUETTE-001, PR #183](https://github.com/leian/UNIVERSALQUIZ/pull/183), commit `92528e5a971f3f91ca9a2c1efe1dcf3f7a5e6899`, `09-partage.png` et `15-schema-zone.png`, profils fictifs ; fichiers intacts, aperçus cadrés en CSS et ouverture complète en nouvel onglet. Budget +131 674 octets. Pas de modification des écrans d’application.
- Recette responsive dédiée : vérifier la position verticale du quiz <= 720 px à 320/390 px, stabilité de la hauteur après réponse (tolérance 2 px), liens internes, images, cibles tactiles, correction et focus. Contrôle navigateur réel et résultats CI à consigner séparément. Lighthouse, appareil physique et WCAG complet non attestés.

## V3 — corrections de Yan du 22/12/2026
- Schéma de la fleur remplacé par la cellule animale (`docs/illustrations/cellule-animale.svg` du catalogue UNIVERSALQUIZ, intégré dans la page pour rendre les zones touchables ; anatomie inchangée). `fleur-en-coupe.svg` retiré.
- Essai en trois questions (zone à toucher, choix, vrai/faux), bilan listant les questions réussies et à rejouer, reprise des seules erreurs, confettis et mascotte en cas de réussite, mascotte d'encouragement sinon. Animations coupées si le système demande moins de mouvement. Toujours ni réseau ni stockage.
- Mascottes officielles `docs/themes/college-f/{bravo,encouragement}.webp`, sans modification.
- Les cinq captures sont refaites sans décor saisonnier : recette PLAQUETTE (UNIVERSALQUIZ main, `SQ_PLAQUETTE=1`, projet mobile) avec `SAISON_EDITEUR_ = 'aucune'` et des titres de quiz neutres, modifiés dans une copie locale jetable uniquement. Profil fictif, images non retouchées.
- Recette navigateur étendue au parcours complet (erreurs, reprise, réussite) à 320/390/768/1024/1440 px. Restent : appareils physiques, Lighthouse, WCAG complet, validation de Yan, report dans la PR #12.
- Animation d'encouragement (22/12/2026, planche ChatGPT demandée et fournie par Yan) : `assets/college-encouragement-anim.webp`, 6 images découpées par `outils/pose-planche.py` (UNIVERSALQUIZ) puis réduites à 256 px. Durées de Yan : 200, 180, 150, 270, 200, 500 ms ; jouée une fois, la 6e image reste. Remplace le basculement de l'image fixe ; mouvements réduits : 6e image directement.
- Titres du bilan (demande de Yan, 22/12/2026) : tirés au hasard selon le score dans `TITRES` de `demo.js` (8 pour 1/3, 3 pour 0/3, 3 pour 2/3) ; « Bien joué » retiré tant qu’il reste des erreurs.
- Registre (Yan, 22/12/2026) : l’essai simule le quiz d’un élève et tutoie (questions, corrections, bilan) ; le reste de la page vouvoie le parent.
- Animation de réussite (22/12/2026, planche ChatGPT fournie par Yan) : `assets/college-bravo-anim.webp`, 6 images de 256 × 280 px à la même échelle que l'encouragement. Durées de Yan : 200, 180, 100, 240, 180, 600 ms ; jouée une fois. Image 4 : la mascotte (pas le skateboard) est remontée de 28 px sur la planche, car sa tête restait à la même hauteur et le saut ne se voyait pas.

## Report en production (PR #12) — 22/12/2026
Version de la preview `4138ecd` validée par Yan le 22/12/2026, reportée sans bandeau, noindex, `_headers`, `PREVIEW.md` ni workflows de prévisualisation. `aide.html`, `confidentialite.html`, `console.html` et `CNAME` restent ceux de `main`. Fusion seulement sur accord explicite de Yan.
- Contrôles automatiques du 22/12/2026 : axe-core WCAG 2.1 A/AA sans violation sur les cinq états de l'essai ; Lighthouse mobile 95, ordinateur 99 avant optimisation, accessibilité, bonnes pratiques et SEO 100 (serveur local). Mascottes du bilan chargées à la première réponse.

## Trois quiz d'exemple — 24/12/2026 (validés par Yan le 24/12/2026)
Sélecteur Sciences / Anglais / Géographie, trois questions chacun ; la cellule reste affichée par défaut. Anglais : deux questions d'écoute (phrases enregistrées, texte affichable et affiché d'office si la lecture échoue), schéma redessiné d'après `en-prepositions` (catalogue UNIVERSALQUIZ, CC BY-NC 4.0 SoccaQuiz). Géographie : `assets/france-regions.webp` du catalogue (CC0, AlexGarel et bayo, Wikimedia), chargée à la demande ; île des Faisans, frontière avec le Brésil (≈ 730 km), 12 fuseaux horaires contre 11 (décompte usuel, timeanddate.com). Hauteur commune aux trois quiz.
- Retour de Yan (24/12/2026) : chaque question a sa propre image, sans repère inutile. Cartes `carte-guyane.svg` et `carte-france-monde.svg` tracées depuis Natural Earth (domaine public, paquet `world-atlas`).
- Son (24/12/2026, muet sur le PC de Yan avec la synthèse vocale du navigateur) : `anglais-under.mp3` et `anglais-colour.mp3`, voix de synthèse britannique Kokoro-82M v1.0 (`bm_george`, vitesse 0,85, licence Apache 2.0), servies par le site.
