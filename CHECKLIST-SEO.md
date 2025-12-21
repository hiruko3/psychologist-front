# 🎯 CHECKLIST SEO - À faire MAINTENANT

## ✏️ 1. PERSONNALISER index.html (src/index.html)

Ouvrir le fichier et remplacer ces valeurs :

### Dans le `<title>` (ligne 6)
```html
<!-- AVANT -->
<title>Psychologue à [Ville] | Consultations en Cabinet et en Ligne | [Nom]</title>

<!-- APRÈS (exemple) -->
<title>Psychologue à Paris 15e | Consultations en Cabinet et en Ligne | Marie Dupont</title>
```

### Dans les meta tags (lignes 11-14)
```
[Ville] → votre ville (ex: "Paris 15e", "Lyon 6e")
[ville] → votre ville en minuscules
[Nom de la psychologue] → votre nom complet
```

### Dans le JSON-LD (lignes 53-85)
Remplacer :
- `[Nom Prénom de la psychologue]` → ex: "Marie Dupont"
- `votre-domaine.fr` → ex: "psychologue-paris15.fr"
- `+33-X-XX-XX-XX-XX` → ex: "+33-1-42-12-34-56"
- `[Adresse du cabinet]` → ex: "15 rue de la Pompe"
- `[Ville]` → ex: "Paris"
- `[Code postal]` → ex: "75015"
- `latitude: 0.0` → coordonnée GPS (ex: 48.8566)
- `longitude: 0.0` → coordonnée GPS (ex: 2.3522)
- URLs réseaux sociaux (lignes 79-80)

### Trouver vos coordonnées GPS
1. Aller sur https://www.google.com/maps
2. Chercher votre adresse
3. Clic droit sur le lieu → "Plus d'infos sur cet endroit"
4. Les coordonnées s'affichent (format: 48.8566, 2.3522)

## 🌐 2. PERSONNALISER robots.txt (public/robots.txt)

Remplacer :
```
votre-domaine.fr → votre vrai domaine
```

## 🗺️ 3. PERSONNALISER sitemap.xml (public/sitemap.xml)

Remplacer TOUTES les occurrences de :
```
votre-domaine.fr → votre vrai domaine
```

Il y a 6 URLs à modifier (accueil, about, speciality, tariff, diploma, contact)

## 📱 4. PERSONNALISER manifest.json (public/manifest.json)

Remplacer :
```
[Nom] → votre nom
```

## ⚠️ VÉRIFICATIONS IMPORTANTES

### Avant de build :
- [ ] Tous les `[...]` sont remplacés
- [ ] Tous les `votre-domaine.fr` sont remplacés
- [ ] Coordonnées GPS sont correctes
- [ ] Numéro de téléphone est correct
- [ ] Adresse est complète et exacte

### Test de build :
```bash
npm install  # Si pas déjà fait
npm run build
```

### Vérifier que ces fichiers existent dans dist/ :
- [ ] dist/psychologist/browser/robots.txt
- [ ] dist/psychologist/browser/sitemap.xml
- [ ] dist/psychologist/browser/manifest.json
- [ ] dist/psychologist/browser/.htaccess

## 🚀 APRÈS DÉPLOIEMENT

### Dans les 24h :
1. [ ] Tester https://votre-domaine.fr/robots.txt
2. [ ] Tester https://votre-domaine.fr/sitemap.xml
3. [ ] Tester https://votre-domaine.fr/manifest.json
4. [ ] Vérifier HTTPS actif (cadenas)

### Dans la première semaine :
1. [ ] Créer compte Google Search Console
2. [ ] Vérifier le site dans Search Console
3. [ ] Soumettre le sitemap
4. [ ] Créer fiche Google My Business
5. [ ] Tester sur PageSpeed Insights

### Tests de validation :
1. [ ] Facebook Debugger : https://developers.facebook.com/tools/debug/
2. [ ] Twitter Card : https://cards-dev.twitter.com/validator
3. [ ] Rich Results : https://search.google.com/test/rich-results
4. [ ] Mobile-Friendly : https://search.google.com/test/mobile-friendly

## 📊 RÉSULTATS ATTENDUS

### Score Lighthouse (après déploiement)
- Performance : > 90
- Accessibilité : > 90
- Best Practices : > 90
- **SEO : 100** ✨

### Dans Google (1-4 semaines)
- Site indexé : `site:votre-domaine.fr`
- Apparition dans résultats locaux
- Rich snippets visibles
- Aperçus corrects sur réseaux sociaux

## 🆘 AIDE

Si problème :
1. Consulter `README-SEO.md` (guide complet)
2. Consulter `SEO-TESTING.md` (procédures de test)
3. Consulter `SEO-ADVANCED.md` (optimisations avancées)
4. Consulter `SEO-SUMMARY.md` (récapitulatif détaillé)

## ⏱️ TEMPS ESTIMÉ

- Personnalisation fichiers : **15-30 min**
- Build et déploiement : **10-20 min**
- Configuration post-déploiement : **30-60 min**
- **Total : environ 1-2 heures**

---

## 🎉 BRAVO !

Une fois tout fait, votre site aura :
- ✅ Score SEO parfait
- ✅ Indexation optimale Google
- ✅ Partages réseaux sociaux corrects
- ✅ Configuration PWA
- ✅ Performance maximale

**Le SEO est un marathon, pas un sprint. Ces optimisations constituent une excellente base !** 🚀

---

📌 **Prochaine étape : Ouvrir `src/index.html` et commencer la personnalisation !**

