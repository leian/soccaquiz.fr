# ACCUEIL-001 — proposition A+C (20/12/2026)

Choix de Yan : combiner A (parcours en images) et C (démonstration d'abord). Maquette à valider avant publication. Le haut de page montre l'ajout d'une leçon et une question de démonstration jouable ; la suite présente les trois étapes, les deux espaces et les six groupes. Le mini-quiz statique ne remplace pas le moteur et n'effectue ni appel réseau, ni stockage.

## Sources des visuels
- Logo officiel déjà présent dans ce dépôt.
- Captures de vrais écrans en recette simulée, profils fictifs : `06-lecons-ajoutees.png`, `10-11-revisions.png`, `14-progres.png`, [PLAQUETTE-001, PR #183](https://github.com/leian/UNIVERSALQUIZ/pull/183), artefact [CI #203](https://github.com/leian/UNIVERSALQUIZ/actions/runs/50602568489). Captures sans retouche ; exemple collège avec décoration saisonnière. À remplacer par une nouvelle recette neutre avant publication si Yan le demande.
- Mascottes officielles : `docs/themes/{petits,lecteurs,explorateurs,college,lycee-gothique,parent}-f/accueil.webp`, dépôt leian/UNIVERSALQUIZ, main lors de la préparation. Les six visuels sont repris sans modification ; aucun nouveau crédit inventé.
- Schéma `docs/illustrations/fleur-en-coupe.svg`, original du catalogue, repris sans modification. Voir [crédits du catalogue](https://github.com/leian/UNIVERSALQUIZ/blob/main/docs/illustrations/credits.html) et [source](https://github.com/leian/UNIVERSALQUIZ/blob/main/docs/illustrations/fleur-en-coupe.svg). Crédit précis par élément à contrôler avant publication ; pas de nouvelle licence attribuée.

## Recette
- Syntaxe JS OK ; scénarios bonne/mauvaise réponse, correction et rejouer avec contrôle de focus en DOM simulé.
- Identifiants HTML uniques, ancres locales, images et attributs alt vérifiés ; budget assets ajoutés 358 670 octets (hors logo existant).
- CSS responsive conçue pour mobile/tablette/desktop, mais Chromium local absent : rendu, accessibilité clavier réelle, tailles 320/390/768/1440, contraste WCAG, Lighthouse, liens réels, appareils physiques restent à contrôler. Pas de score Lighthouse revendiqué.
- Route de connexion, aide, politique FR/EN, contact, licence conservés ; aucune modification d'OAuth, des données familles, du fichier CNAME ou de la console. Lien « Mon espace » vers la route de connexion actuelle (pas de nouvelle route enfant).
- Aucun déploiement ni fusion avant accord explicite de Yan.
