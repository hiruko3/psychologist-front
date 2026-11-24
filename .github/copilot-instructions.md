# Instructions Copilot — Site vitrine Psychologue

## Contexte du projet
Ce dépôt contient le **site vitrine statique** d'une praticienne en psychologie (page de présentation, spécialités, diplômes, tarifs, contact).

- **Type de site** : site statique de présentation (pas de back-office, pas d'authentification).
- **Pas de base de données** : toutes les données (diplômes, spécialités, tarifs...) sont codées en dur dans des modèles TypeScript (`src/app/model/*`) ou des services statiques (`src/app/service/*`). N'introduis pas de BDD ni d'API externe sans demande explicite.
- **Framework** : Angular 20 (standalone components, signals), avec **SSR (Server-Side Rendering)** activé via `@angular/ssr`. Le rendu serveur doit rester performant : éviter tout code bloquant, toute dépendance `window`/`document` non protégée (toujours vérifier `isPlatformBrowser` / utiliser `afterNextRender` si nécessaire).
- **Style** : SCSS avec design tokens centralisés dans `src/styles/token.scss`. Composants de design réutilisables dans `src/design/` (`button`, `card`).

## Exigences non négociables sur toute modification

### 1. Accessibilité RGAA
Chaque composant/page modifié doit respecter les règles **RGAA (Référentiel Général d'Amélioration de l'Accessibilité)** :
- Structure sémantique HTML correcte (titres hiérarchiques `h1`→`h6`, `nav`, `main`, `section`, `article`...).
- Attributs `alt` pertinents sur toutes les images porteuses de sens, `alt=""` pour les images décoratives.
- Attributs ARIA uniquement quand nécessaire, et corrects (`aria-label`, `aria-labelledby`, `role`...).
- Contrastes de couleurs suffisants (respecter les tokens de `token.scss`).
- Navigation complète au clavier (focus visible, ordre de tabulation logique, pas de piège au clavier).
- Formulaires : labels associés à chaque champ, messages d'erreur annoncés (`aria-live`, `aria-describedby`).
- Ne jamais supprimer un attribut d'accessibilité existant sans le remplacer par un équivalent.

### 2. Responsive / mobile-first
- Toute mise en page doit s'afficher correctement sur mobile, tablette et desktop.
- Utiliser des unités relatives (`rem`, `%`, `vw/vh`, `clamp()`) plutôt que des valeurs fixes en `px` quand c'est pertinent.
- Vérifier les media queries existantes dans les fichiers `.scss` du composant avant d'en ajouter de nouvelles, et rester cohérent avec les breakpoints déjà utilisés dans le projet.
- Tester mentalement l'affichage sur petit écran (textes, boutons, images ne doivent jamais déborder ou devenir illisibles).

### 3. Performance SSR
- Ne pas casser l'hydratation (`provideClientHydration`). Éviter les divergences de contenu entre rendu serveur et client.
- Privilégier le chargement différé (lazy loading) des routes/images lourdes.
- Ne pas introduire d'appels réseau superflus côté serveur.

## Conventions de code
- Composants Angular **standalone**, signals plutôt que `BehaviorSubject` quand possible.
- Respecter l'arborescence existante : `features/` pour les sections de page, `pages/` pour les éléments de layout global (navbar, footer, accueil), `design/` pour les composants UI génériques, `model/` et `service(s)/` pour les données.
- Un fichier de test (`*.spec.ts`) doit accompagner chaque composant/service modifié ou créé ; mettre à jour les tests existants plutôt que les supprimer.
- Respecter la configuration `prettier` définie dans `package.json`.
- Ne jamais committer de secrets, clés API ou données personnelles réelles.

## Avant de proposer une modification
1. Vérifier l'impact sur l'accessibilité (RGAA) et le responsive.
2. Vérifier que le rendu SSR n'est pas cassé.
3. Lancer/mettre à jour les tests unitaires concernés (`ng test`).
4. Documenter les changements significatifs dans un fichier `*.md` dédié si le projet suit déjà cette convention (voir les fichiers `*-DOCUMENTATION.md` / `*-STYLE-IMPROVEMENTS.md` existants).

