# 🧪 Test rapide des améliorations SEO

## Vérification locale (avant déploiement)

### 1. Build du projet
```bash
npm run build
```

### 2. Vérifier que les fichiers sont bien copiés
Après le build, vérifier dans le dossier `dist/` que ces fichiers existent :
- ✅ `robots.txt`
- ✅ `sitemap.xml`
- ✅ `manifest.json`
- ✅ `.htaccess` (si Apache)

### 3. Tester localement avec un serveur
```bash
# Servir le build en local
npx http-server dist/psychologist/browser -p 8080
```

Puis visiter : http://localhost:8080

### 4. Vérifications dans le navigateur

#### Dans l'inspecteur (F12) :
1. **Onglet Elements/Head** : Vérifier que toutes les meta tags sont présentes
2. **Onglet Console** : Pas d'erreurs JavaScript
3. **Onglet Network** : Vérifier que manifest.json se charge
4. **Onglet Application** :
   - Manifest : Voir les infos de l'app
   - Service Workers (si configuré)

#### Tester les URLs SEO :
- http://localhost:8080/robots.txt ✅
- http://localhost:8080/sitemap.xml ✅
- http://localhost:8080/manifest.json ✅

## Tests après déploiement

### 1. Validateurs en ligne

#### Meta tags
- **Facebook Debugger** : https://developers.facebook.com/tools/debug/
  - Entrez votre URL
  - Vérifiez l'aperçu Open Graph

- **Twitter Card Validator** : https://cards-dev.twitter.com/validator
  - Testez l'aperçu Twitter

#### Données structurées
- **Google Rich Results Test** : https://search.google.com/test/rich-results
  - Testez votre page d'accueil
  - Vérifiez que le type "Psychologist" est reconnu

#### Sitemap
- **XML Sitemap Validator** : https://www.xml-sitemaps.com/validate-xml-sitemap.html

### 2. Google Search Console

Une fois le site en ligne :
1. Aller sur https://search.google.com/search-console
2. Ajouter votre propriété (domaine)
3. Vérifier la propriété (plusieurs méthodes disponibles)
4. Soumettre le sitemap : `https://votre-domaine.fr/sitemap.xml`
5. Utiliser "Inspection d'URL" pour tester l'indexation

### 3. Tests de performance

#### PageSpeed Insights
https://pagespeed.web.dev/
- Score mobile > 90 = Excellent
- Score desktop > 95 = Excellent

#### Lighthouse (Chrome DevTools)
```
F12 → Onglet Lighthouse → Générer un rapport
```

Objectifs :
- ✅ Performance : > 90
- ✅ Accessibilité : > 90
- ✅ Best Practices : > 90
- ✅ SEO : 100

### 4. Test mobile

- **Google Mobile-Friendly Test** : https://search.google.com/test/mobile-friendly
- **Responsive Design Mode** dans le navigateur (F12)

### 5. Vérifier l'indexation Google

Après quelques jours/semaines :
```
site:votre-domaine.fr
```
Dans Google Search pour voir les pages indexées.

## Checklist pré-déploiement

Avant de mettre en production, assurez-vous de :

- [ ] Avoir remplacé TOUS les `[...]` dans index.html
- [ ] Avoir remplacé `votre-domaine.fr` partout
- [ ] Avoir ajouté les vraies coordonnées GPS
- [ ] Avoir vérifié les numéros de téléphone
- [ ] Avoir optimisé toutes les images
- [ ] Avoir un certificat SSL (HTTPS)
- [ ] Avoir testé sur mobile ET desktop
- [ ] Avoir configuré Google Analytics (optionnel)

## Suivi SEO mensuel

### Actions recommandées chaque mois :
1. Vérifier Google Search Console :
   - Erreurs d'exploration
   - Pages indexées
   - Requêtes de recherche
   - Clics et impressions

2. Mettre à jour le sitemap.xml si nouveau contenu

3. Vérifier les performances avec PageSpeed

4. Analyser Google Analytics (si configuré)

5. Répondre aux avis Google My Business

## 🆘 Résolution de problèmes

### Robots.txt non accessible
- Vérifier que le fichier est dans `public/`
- Vérifier qu'Angular le copie (angular.json → assets)
- Vérifier l'URL : `https://votre-domaine.fr/robots.txt`

### Sitemap non reconnu dans Search Console
- Vérifier la syntaxe XML
- Vérifier que toutes les URLs sont accessibles
- Vérifier le protocole (http vs https)

### Open Graph ne s'affiche pas sur Facebook
- Utiliser le Facebook Debugger
- Cliquer sur "Scrape Again" pour forcer la mise à jour du cache

### Pages non indexées
- Vérifier robots.txt (pas de Disallow sur ces pages)
- Soumettre manuellement dans Search Console
- Vérifier qu'il n'y a pas de balise `noindex`

## 📚 Ressources utiles

- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org Psychologist](https://schema.org/Psychologist)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)

