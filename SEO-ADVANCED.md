# Configuration avancée SEO

## Google Verification

Plusieurs méthodes pour vérifier votre site dans Google Search Console :

### Méthode 1 : Fichier HTML (Recommandée)
1. Dans Google Search Console, sélectionnez "Fichier HTML"
2. Téléchargez le fichier `googleXXXXXXXXXXXXXXX.html`
3. Placez-le dans le dossier `public/`
4. Angular le copiera automatiquement lors du build
5. Vérifiez qu'il est accessible : `https://votre-domaine.fr/googleXXXXXXXXXXXXXXX.html`

### Méthode 2 : Meta tag (Alternative)
Ajoutez dans `src/index.html` dans le `<head>` :
```html
<meta name="google-site-verification" content="VOTRE_CODE_ICI" />
```

## Balises supplémentaires pour SEO avancé

### Schema.org - Organization (ajout recommandé)
À ajouter dans index.html après le script Psychologist existant :
```json
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://votre-domaine.fr/#organization",
  "name": "Cabinet de Psychologie [Nom]",
  "url": "https://votre-domaine.fr",
  "logo": "https://votre-domaine.fr/icons/psychologist.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+33-X-XX-XX-XX-XX",
    "contactType": "Appointments",
    "availableLanguage": ["French", "English"]
  }
}
```

### Breadcrumb Schema (pour navigation)
Pour chaque page, vous pouvez ajouter :
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Accueil",
      "item": "https://votre-domaine.fr/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "À propos",
      "item": "https://votre-domaine.fr/about"
    }
  ]
}
```

## Balises alternatives pour le multilangue

Si vous ajoutez une version anglaise :
```html
<link rel="alternate" hreflang="fr" href="https://votre-domaine.fr/" />
<link rel="alternate" hreflang="en" href="https://votre-domaine.fr/en/" />
<link rel="alternate" hreflang="x-default" href="https://votre-domaine.fr/" />
```

## Politique de confidentialité et CGU

Pour le RGPD et améliorer la confiance (facteur SEO indirect) :

### Créer une page Mentions Légales
- Route : `/legal`
- Contenu : Mentions légales, politique de confidentialité, cookies

### Créer une page CGV (si applicable)
- Route : `/terms`
- Conditions générales de vente ou d'utilisation

Puis les ajouter au sitemap.xml et au footer.

## Bing Webmaster Tools

Ne pas oublier Bing (2e moteur de recherche) :
1. S'inscrire sur https://www.bing.com/webmasters
2. Importer les données depuis Google Search Console (option rapide)
3. Soumettre le sitemap

## Optimisations d'images avancées

### Format WebP
Convertir les images PNG/JPG en WebP pour gain de performance :
```bash
# Avec cwebp (Google)
cwebp -q 80 input.png -o output.webp
```

### Images responsives
Dans les composants Angular, utiliser srcset :
```html
<img 
  src="image-800.jpg"
  srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
  alt="Description complète"
  loading="lazy"
/>
```

### Lazy loading natif
Angular 17+ le supporte nativement. Ajouter `loading="lazy"` sur les images.

## Rich Snippets supplémentaires

### FAQ Schema (si page FAQ)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Quels sont les tarifs d'une consultation ?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Le tarif d'une consultation est de XX€."
    }
  }]
}
```

### Review Schema (avis clients)
```json
{
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": "Psychologist",
    "name": "[Nom]"
  },
  "author": {
    "@type": "Person",
    "name": "Client"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5"
  },
  "reviewBody": "Excellente psychologue..."
}
```

## Liens internes

Stratégie de maillage interne pour SEO :
- Lier la page d'accueil aux spécialités
- Lier les spécialités à la page contact
- Lier à propos aux diplômes
- Utiliser des ancres descriptives (éviter "cliquez ici")

Exemple :
```html
<a href="/speciality">Découvrez mes spécialités en psychothérapie</a>
<!-- Mieux que : -->
<a href="/speciality">Cliquez ici</a>
```

## Analytics avancé

### Google Tag Manager (alternative à Analytics)
Plus flexible pour gérer plusieurs scripts :
1. Créer un compte sur https://tagmanager.google.com
2. Ajouter le script GTM dans index.html
3. Configurer les tags (Analytics, Facebook Pixel, etc.)

### Événements personnalisés
Pour tracker les actions importantes :
```typescript
// Dans un composant Angular
trackEvent(action: string, category: string, label: string) {
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      'event_category': category,
      'event_label': label
    });
  }
}

// Exemple d'utilisation
onContactFormSubmit() {
  this.trackEvent('submit', 'Contact Form', 'Header Form');
  // ... reste du code
}
```

## Tests A/B pour optimisation

Une fois le trafic établi :
- Tester différents titres
- Tester différentes descriptions
- Tester l'emplacement des CTA (Call-to-Action)
- Utiliser Google Optimize (gratuit)

## Local SEO avancé

### Données NAP (Name, Address, Phone)
S'assurer que ces infos sont identiques partout :
- Site web
- Google My Business
- Pages Jaunes
- Annuaires professionnels
- Réseaux sociaux

### Citations locales
S'inscrire sur :
- Doctolib (si applicable)
- PagesJaunes.fr
- Yelp
- TripAdvisor (si pertinent)
- Annuaires spécialisés psychologues

## Monitoring continu

### Outils gratuits recommandés
1. **Google Search Console** (essentiel)
2. **Google Analytics 4** (statistiques)
3. **Google My Business** (SEO local)
4. **Bing Webmaster Tools**
5. **Ubersuggest** (mots-clés, limite gratuite)

### Alertes à configurer
- Google Alerts pour votre nom
- Moniteur de position pour mots-clés principaux
- Alertes Search Console (erreurs exploration)

## Sécurité et confiance (facteurs SEO)

- ✅ HTTPS obligatoire
- ✅ Politique de confidentialité visible
- ✅ Mentions légales conformes
- ✅ Pas de liens cassés (tester régulièrement)
- ✅ Site rapide (< 3s de chargement)
- ✅ Responsive design impeccable

## Contenu pour améliorer le SEO

### Blog (optionnel mais très efficace)
Créer des articles :
- "Quand consulter un psychologue ?"
- "Différence entre psychologue et psychiatre"
- "Comment se déroule une première consultation ?"
- "La thérapie cognitive : en quoi ça consiste ?"

Chaque article = nouvelle page à indexer = plus de trafic potentiel.

### Témoignages clients
- Améliore la confiance (facteur indirect)
- Contenu unique
- Peut inclure des mots-clés naturels

## Conclusion

Le SEO est un travail continu. Les améliorations apportées constituent une excellente base, mais pour des résultats optimaux :

1. **Court terme (0-1 mois)** : Configuration technique ✅ (fait)
2. **Moyen terme (1-3 mois)** : Contenu, backlinks, Google My Business
3. **Long terme (3-12 mois)** : Optimisation continue, blog, autorité

Patience et régularité sont les clés du succès en SEO ! 🚀

