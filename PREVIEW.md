# Environnement de prévisualisation SoccaQuiz

Branche dédiée `preview`, initialisée depuis la PR [#12](https://github.com/leian/soccaquiz.fr/pull/12) (9582f12). **Ne jamais fusionner cette branche vers main.** La production conserve sa branche et son domaine actuels.

## Mise en service — 20/12/2026

- Projet Cloudflare Pages indépendant `soccaquiz-preview`, [adresse permanente fonctionnelle](https://soccaquiz-preview.pages.dev/). Déploiement statique confirmé par Cloudflare (20/20 fichiers). Source `e250c2477929ce6cd5bf2eda11f850c6e28f3f24` : blobs vérifiés, docs Markdown et console.html exclus de l'archive de publication ; CNAME de production absent.
- Recette navigateur : ouverture HTTPS, question illustrative, mauvaise réponse, rejouer, bonne réponse vérifiés ; pas de connexion à l'application réelle ni recette responsive exhaustive. Le méta robots noindex/nofollow et le fichier _headers sont présents ; en-tête HTTP effectif à vérifier.
- Domaine `preview.soccaquiz.fr` associé au projet. Le 20/12/2026, CNAME `preview` → `soccaquiz-preview.pages.dev.` (TTL 300 secondes) créé chez Gandi et vérifié dans la zone DNS ; aucun autre enregistrement modifié. « Check DNS records » lancé côté Cloudflare ; validation DNS et activation HTTPS en attente. Ne pas transférer la zone ni modifier les autres enregistrements.
- Déploiement direct statique : pas d'intégration GitHub automatique. Pour automatiser ultérieurement, préférer un déploiement Wrangler avec jeton à périmètre minimal dans les secrets d'un workflow dédié, soumis à autorisation (aucun secret créé ou copié). Ne pas autoriser l'intégration GitHub sans décision de Yan.

## Maintenir la prévisualisation

Reporter uniquement les commits de la PR à tester sur `preview` (ou reconstruire à partir de sa tête en réappliquant les protections preview). Constituer un ZIP des fichiers de site publics à la racine, sans docs internes, console.html, CNAME ni données privées ; conserver _headers et l'avertissement de test. Déployer uniquement dans `soccaquiz-preview` par Create deployment. Garder lien PR, SHA source, date et résultat de la recette. Ne jamais fusionner `preview` vers `main` ; seule la PR d'origine peut être fusionnée sur accord de Yan.

Les liens de connexion conduisent à l'application réelle : ne pas tester avec des données fictives dans la production. 
