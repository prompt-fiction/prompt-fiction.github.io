# Prompt Fiction

Blog sur l'IA, fait avec Astro.

    docker compose up -d

Le site est sur http://localhost:4321 et se met à jour à chaque enregistrement.

## Écrire un article

Ajouter un fichier `.md` dans `src/content/blog/`. Le nom du fichier devient l'adresse de l'article.

    ---
    title: "Titre"
    description: "Une phrase de présentation."
    pubDate: 2026-12-16
    draft: true
    lang: fr
    translation: nom-du-fichier-de-l-autre-langue
    ---

`lang` vaut `fr` par défaut. `translation` est facultatif et relie les deux versions d'un même article.
Un brouillon (`draft: true`) s'affiche en local et n'est jamais inclus dans la version publiée.
Passer à `draft: false` pour le publier.

## Images d'aperçu

    npm run og

À lancer sur la machine (Google Chrome nécessaire) après un nouvel article ou un changement de titre. Les images vont dans
`public/og/` ; sans image, l'article utilise celle du blog.

## Publier

Chaque envoi sur `main` met à jour https://prompt-fiction.github.io.

Pour tester la version publiée en local :

    docker compose run --rm blog npm run build
