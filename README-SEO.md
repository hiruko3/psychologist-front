# Guide d'amélioration SEO - Cabinet de Psychologie

## 📋 Fichiers créés

### 1. **robots.txt** (`/public/robots.txt`)
- Indique aux robots des moteurs de recherche comment explorer votre site
- Référence le sitemap.xml
- **Action requise** : Remplacer `votre-domaine.fr` par votre vrai domaine

### 2. **sitemap.xml** (`/public/sitemap.xml`)
- Liste toutes les pages de votre site pour Google
- Aide les moteurs de recherche à indexer toutes vos pages
- **Actions requises** :
  - Remplacer `votre-domaine.fr` par votre vrai domaine
  - Mettre à jour les dates `<lastmod>` lors de modifications
  - Soumettre ce fichier à Google Search Console

### 3. **manifest.json** (`/public/manifest.json`)
- Permet à votre site d'être installé comme PWA (Progressive Web App)
- Améliore l'expérience mobile
- **Actions requises** :
  - Remplacer `[Nom]` par votre nom
  - Adapter les icônes si nécessaire

### 4. **.htaccess** (`/public/.htaccess`)
- Configuration Apache pour performances et SEO
- Compression, cache, redirections HTTPS
- **Note** : Uniquement si vous utilisez Apache. Pour Nginx, voir ci-dessous.

### 5. **index.html modifié** (`/src/index.html`)
- Métadonnées complètes pour SEO
- Open Graph (Facebook, LinkedIn)
- Twitter Cards
- Données structurées JSON-LD (Schema.org)

## ✏️ Personnalisation requise

### Dans `src/index.html`, remplacer :
- `[Ville]` → Votre ville (ex: "Paris", "Lyon")
- `[Nom]` ou `[Nom Prénom de la psychologue]` → Votre nom complet
- `votre-domaine.fr` → Votre nom de domaine réel
- `[Adresse du cabinet]` → Adresse complète
- `[Code postal]` → Code postal
- `+33-X-XX-XX-XX-XX` → Votre numéro de téléphone
- Coordonnées GPS : `latitude` et `longitude` (utilisez Google Maps)
- URLs réseaux sociaux dans `sameAs`

### Dans tous les fichiers :
- Remplacer `votre-domaine.fr` par votre domaine réel

## 🚀 Actions post-déploiement

### 1. Google Search Console
- Créer un compte : https://search.google.com/search-console
- Ajouter et vérifier votre site
- Soumettre votre sitemap.xml : `https://votre-domaine.fr/sitemap.xml`

### 2. Google My Business
- Créer une fiche d'établissement : https://business.google.com
- Essentiel pour le référencement local
- Ajouter photos, horaires, avis clients

### 3. Certificat SSL (HTTPS)
- Obligatoire pour un bon SEO
- Gratuit avec Let's Encrypt
- Décommenter les lignes HTTPS dans .htaccess

### 4. Optimisation des images
- Compresser toutes les images (TinyPNG, ImageOptim)
- Ajouter des attributs `alt` descriptifs
- Format WebP recommandé

### 5. Google Analytics (optionnel)
Ajouter dans `index.html` avant `</head>` :
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🎯 Mots-clés recommandés

Pour votre contenu, utilisez ces mots-clés naturellement :
- Psychologue [ville]
- Consultation psychologique
- Thérapie cognitive et comportementale (TCC)
- Accompagnement psychologique
- Soutien psychologique
- Psychologue pour adultes/adolescents/enfants
- Consultation en ligne / téléconsultation
- Psychologue diplômée
- Cabinet de psychologie

## 📱 Configuration Nginx (alternative à .htaccess)

Si vous utilisez Nginx au lieu d'Apache, créer un fichier de configuration :

```nginx
# Compression gzip
gzip on;
gzip_types text/css application/javascript text/html text/plain application/json;

# Cache
location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

# Angular routing
location / {
    try_files $uri $uri/ /index.html;
}

# Force HTTPS
if ($scheme != "https") {
    return 301 https://$host$request_uri;
}
```

## 🔍 Tests de performance et SEO

Après déploiement, tester avec :
1. **PageSpeed Insights** : https://pagespeed.web.dev/
2. **Lighthouse** (dans Chrome DevTools)
3. **SEO Checker** : https://www.seobility.net/fr/
4. **Mobile-Friendly Test** : https://search.google.com/test/mobile-friendly

## ✅ Checklist finale

- [ ] Remplacer toutes les valeurs `[...]` et `votre-domaine.fr`
- [ ] Vérifier que robots.txt et sitemap.xml sont accessibles
- [ ] Tester sur mobile et desktop
- [ ] Créer compte Google Search Console
- [ ] Activer HTTPS
- [ ] Créer fiche Google My Business
- [ ] Optimiser toutes les images
- [ ] Ajouter des balises alt aux images
- [ ] Tester la vitesse du site
- [ ] Vérifier les liens cassés

## 📞 Support

Pour toute question sur l'implémentation SEO, consultez :
- Documentation Google Search : https://developers.google.com/search/docs
- Schema.org pour données structurées : https://schema.org/Psychologist

