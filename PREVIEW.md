# Environnement de prévisualisation SoccaQuiz

Branche dédiée `preview`, initialisée depuis la PR [#12](https://github.com/leian/soccaquiz.fr/pull/12) (9582f12). **Ne jamais fusionner cette branche vers main.** La production conserve sa branche et son domaine actuels.

Cette branche contient uniquement des fichiers publics et des captures fictives. CNAME de production absent ; robots noindex/nofollow sur l'accueil et en-tête Cloudflare sur tout le site. Aucun secret, compte de test, modification OAuth ou donnée familiale. Les liens de connexion conduisent à l'application réelle : ne pas tester avec des données fictives dans la production.

## Mise en service à confirmer
- Créer un projet Cloudflare Pages séparé, lié à `leian/soccaquiz.fr`, branche de publication `preview`, aucune commande de build, répertoire racine `/`. Ne pas modifier le projet ou les DNS de production. Vérifier la disponibilité et l'unicité de `preview.soccaquiz.fr` avant de l'associer au nouveau projet ; vérifier HTTPS et en-tête noindex.
- Vérifier le rendu et le fonctionnement avec la maquette de la PR #12, puis vérifier que `soccaquiz.fr` reste inchangé. Le sous-domaine n'est pas encore configuré.
- Pour une nouvelle version, reporter uniquement les commits de la PR à tester sur `preview` (ou reconstruire à partir de sa tête en réappliquant les protections preview). Garder le lien de la PR, le SHA source, le résultat de la recette et sa date. Ne pas fusionner `preview` vers `main` ; seule la PR d'origine peut être fusionnée sur accord de Yan.
