# 🎯 Guide Rapide : Changer la hauteur du Header

## ⚡ TL;DR (Too Long; Didn't Read)

**Pour changer la hauteur du header sticky :**

1. Ouvrir `src/styles/token.scss`
2. Modifier ces 2 lignes :
```scss
--header-height: 120px;           /* Votre nouvelle hauteur */
--header-scroll-offset: 140px;    /* Nouvelle hauteur + 20px de marge */
```
3. **C'est tout !** ✨

Tout se met à jour automatiquement :
- ✅ Hauteur du header
- ✅ Offset de scroll CSS
- ✅ Offset de scroll programmatique
- ✅ Tous les composants

---

## 📝 Exemples concrets

### Header plus petit (60px)
```scss
--header-height: 60px;
--header-scroll-offset: 80px;    /* 60px + 20px */
```

### Header plus grand (120px)
```scss
--header-height: 120px;
--header-scroll-offset: 140px;   /* 120px + 20px */
```

### Header très grand (150px)
```scss
--header-height: 150px;
--header-scroll-offset: 170px;   /* 150px + 20px */
```

### Marge personnalisée
```scss
--header-height: 80px;
--header-scroll-offset: 110px;   /* 80px + 30px de marge */
```

### Calcul automatique (recommandé)
```scss
--header-height: 80px;
--header-scroll-offset: calc(var(--header-height) + 20px);
```
✨ Le navigateur calcule automatiquement !

---

## 🧪 Tester après modification

1. **Sauvegarder** `token.scss`
2. **Recharger** la page (ou hot-reload automatique)
3. **Cliquer** sur un lien de navigation
4. **Vérifier** que le contenu est bien visible sous le header

---

## 🎓 Pourquoi ça marche ?

Grâce au **Single Source of Truth** :

```
token.scss (--header-height)
     ↓
navbar.scss (height: var(--header-height))
     ↓
Header prend la bonne hauteur !

token.scss (--header-scroll-offset)
     ↓
styles.scss (scroll-padding-top: var(...))
     ↓
scroll-offset.service.ts (getComputedStyle)
     ↓
Offset de scroll appliqué !
```

---

## ⚠️ À ne PAS faire

### ❌ Modifier la hauteur dans navbar.scss
```scss
/* navbar.scss */
height: 120px;  /* ← NON ! Modifier dans token.scss */
```

### ❌ Modifier l'offset dans styles.scss
```scss
/* styles.scss */
scroll-padding-top: 140px;  /* ← NON ! Modifier dans token.scss */
```

### ❌ Modifier l'offset dans le service
```typescript
// scroll-offset.service.ts
return 140;  // ← NON ! Le service lit token.scss automatiquement
```

---

## ✅ La bonne méthode

**UN SEUL FICHIER à modifier :**

```scss
/* src/styles/token.scss */

/* ---- Header/Navigation ---- */
--header-height: 80px;              /* ← Modifier ICI */
--header-scroll-offset: 100px;      /* ← Et ICI */
```

**Tout le reste se met à jour automatiquement ! 🎯**

---

## 📐 Formule de calcul

```
--header-scroll-offset = --header-height + marge souhaitée
```

**Marge recommandée :** 20px minimum

**Exemples :**
- Header 60px + 20px = 80px offset
- Header 80px + 20px = 100px offset ✅ (actuel)
- Header 100px + 20px = 120px offset
- Header 120px + 30px = 150px offset

---

## 🎨 Header responsive

Si votre header change de hauteur sur mobile, vous pouvez ajouter :

```scss
/* token.scss */
:root {
  --header-height: 80px;
  --header-scroll-offset: 100px;
}

/* Version mobile */
@media (max-width: 600px) {
  :root {
    --header-height: 60px;
    --header-scroll-offset: 80px;
  }
}
```

✨ Le service lira automatiquement la bonne valeur selon la taille d'écran !

---

## 🔍 Debug : Vérifier la valeur actuelle

### Dans le navigateur (DevTools)

1. **F12** → Console
2. Taper :
```javascript
getComputedStyle(document.documentElement)
  .getPropertyValue('--header-scroll-offset')
```
3. Résultat : `"100px"` (ou votre valeur)

### Vérifier visuellement

1. **Inspecter** le header (F12 → Elements)
2. Regarder la **height** calculée
3. Devrait correspondre à `--header-height`

---

## 🐛 Problèmes courants

### Le header ne change pas de taille
- ✅ Vérifier que vous avez modifié `--header-height` dans **token.scss**
- ✅ Recharger la page (Ctrl+R ou Cmd+R)
- ✅ Vider le cache (Ctrl+Shift+R)

### L'offset ne fonctionne pas
- ✅ Vérifier que vous avez modifié `--header-scroll-offset` dans **token.scss**
- ✅ Vérifier que la valeur est plus grande que `--header-height`
- ✅ Tester sur une page fraîche (pas de cache)

### Le contenu est encore caché
- ✅ Augmenter `--header-scroll-offset`
- ✅ Essayer : `--header-height + 30px` au lieu de `+ 20px`

---

## 📚 Fichiers à connaître

### À modifier (1 fichier)
✅ `src/styles/token.scss` → Les 2 variables

### À ne PAS modifier (tout est automatique)
❌ `src/styles.scss` → Utilise la variable
❌ `src/app/pages/navbar-component/navbar-component.scss` → Utilise la variable
❌ `src/app/services/scroll-offset.service.ts` → Lit la variable

---

## 🎯 Résumé en 3 étapes

1. **Ouvrir** `src/styles/token.scss`
2. **Modifier** les 2 variables :
   ```scss
   --header-height: XXpx;
   --header-scroll-offset: YYpx;
   ```
3. **Sauvegarder** → Tout fonctionne !

**C'est aussi simple que ça ! 🚀**

---

## 💡 Conseil pro

Utilisez le calcul automatique pour éviter les erreurs :

```scss
--header-height: 80px;
--header-scroll-offset: calc(var(--header-height) + 20px);
```

Comme ça, vous ne modifiez qu'**une seule ligne** !

---

**Temps de modification : 30 secondes ⚡**  
**Complexité : Très facile 😊**  
**Risque d'erreur : Quasi nul ✅**

