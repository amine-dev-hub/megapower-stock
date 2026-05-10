# Mega Power Stock — Site vitrine premium B2B

Site vitrine professionnel pour **Mega Power Stock**, société tunisienne de distribution B2B spécialisée en matériel électrique et sécurité électronique.

Construit avec **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion** et **Lucide Icons**.

---

## 🎨 Direction artistique

- **Palette** : bleu électrique (`#0066FF`), blanc, gris métallique (`steel`), carbone profond
- **Typographie** : Space Grotesk (display) + Inter Tight (body) + JetBrains Mono (accents)
- **Style** : corporate premium, haute lisibilité, accent technologique
- **Animations** : reveal on scroll, parallax doux, micro-interactions sur cartes, compteurs animés, hero dynamique avec orbes de lumière

---

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir http://localhost:3000
```

### Build production

```bash
npm run build
npm start
```

### Déploiement

Le projet est prêt pour un déploiement sur **Vercel** (recommandé), **Netlify**, ou toute plateforme compatible Next.js.

---

## 📁 Structure du projet

```
megapower-stock/
├── app/
│   ├── globals.css          # Design tokens + utilitaires premium
│   ├── layout.tsx           # Fonts, SEO meta, JSON-LD schema.org
│   └── page.tsx             # Assemblage de toutes les sections
├── components/
│   ├── Navbar.tsx           # Sticky navbar transparente → solide
│   ├── Hero.tsx             # Hero avec parallax et orbes de lumière
│   ├── About.tsx            # Section à propos (layout éditorial)
│   ├── Products.tsx         # 8 univers produits (grille bento)
│   ├── Brands.tsx           # Marques distribuées (UNV, CHINT, IMOU…)
│   ├── WhyUs.tsx            # 6 raisons de nous choisir
│   ├── Stats.tsx            # Chiffres clés avec compteurs animés
│   ├── Contact.tsx          # CTA WhatsApp + adresse + téléphone
│   ├── Footer.tsx           # Footer premium complet
│   └── WhatsAppFloat.tsx    # Bouton flottant avec tooltip
├── lib/
│   └── constants.ts         # Coordonnées centralisées
├── public/
│   └── assets/
│       ├── logo.png
│       ├── product-showcase.jpeg
│       └── hero-product.jpeg
├── tailwind.config.js       # Palette custom + animations keyframes
├── next.config.js
├── tsconfig.json
├── postcss.config.js
└── package.json
```

---

## 🖼️ Intégration des assets

Les 3 images fournies ont été pré-copiées dans `public/assets/` :

| Fichier | Utilisation |
|---|---|
| `logo.png` | Navbar, Footer, WhatsApp tooltip, favicon |
| `product-showcase.jpeg` | Image principale du Hero (colonne droite) |
| `hero-product.jpeg` | Asset de réserve / usage futur |

**Pour remplacer une image** : déposez simplement votre nouveau fichier au même emplacement avec le même nom (ou modifiez les chemins dans les composants).

---

## 📝 Modifier les informations de contact

Toutes les coordonnées sont centralisées dans **`lib/constants.ts`** :

```typescript
export const COMPANY = {
  name: 'Mega Power Stock',
  phone: '+216 99 919 127',
  phoneRaw: '+21699919127',
  whatsapp: '21699919127',
  email: 'contact@megapowerstock.tn',
  address: {
    street: 'Rue Bir Haloul, Hammam Sousse',
    city: 'Sousse',
    country: 'Tunisie',
    postal: '4011',
  },
  hours: 'Lundi – Samedi · 08:00 — 18:00',
};
```

Une seule modification met à jour tout le site.

---

## 🎯 Sections du site

| # | Section | Composant |
|---|---|---|
| 01 | Hero dynamique avec double CTA | `Hero.tsx` |
| 02 | À propos (layout éditorial sticky) | `About.tsx` |
| 03 | 8 univers produits (bento grid) | `Products.tsx` |
| 04 | Marques distribuées | `Brands.tsx` |
| 05 | Pourquoi nous choisir (6 cartes) | `WhyUs.tsx` |
| 06 | Chiffres clés (compteurs animés) | `Stats.tsx` |
| 07 | Contact / CTA final | `Contact.tsx` |
| 08 | Footer premium | `Footer.tsx` |
| — | Bouton WhatsApp flottant | `WhatsAppFloat.tsx` |

---

## ✨ Animations intégrées

- **Reveal on scroll** via `motion.div` + `whileInView` (Framer Motion)
- **Parallax** léger sur le Hero (`useScroll` + `useTransform`)
- **Compteurs animés** dans la section Stats (`useMotionValue` + `animate()`)
- **Sticky navbar** transparente → solide au scroll (`scrollY > 24`)
- **Micro-interactions** : hover sur cartes, translate, glow, scale
- **Path drawing** SVG animé (souligné du Hero, ligne électrique dans Stats)
- **Tooltip auto-pop** sur le WhatsApp flottant après 2s

---

## 🔍 SEO & performance

- **Métadonnées complètes** dans `app/layout.tsx` (title, description, Open Graph, Twitter Card)
- **JSON-LD schema.org** `LocalBusiness` injecté pour le référencement local
- **Fonts Google optimisées** via `next/font` (swap, subset latin)
- **Images optimisées** via `next/image` (lazy-loading, responsive sizes)
- **Lang FR** + viewport mobile-first
- **Accessibilité** : focus visible, aria-labels, contrast AA

### Liens à mettre à jour pour la mise en production

Dans `app/layout.tsx`, remplacez `https://megapowerstock.tn` par votre vrai domaine dans :

- `metadataBase`
- `openGraph.url`
- `alternates.canonical`
- Le schema JSON-LD (`@id`, `url`, `image`)

---

## 🎨 Personnalisation de la palette

La palette complète est définie dans `tailwind.config.js` sous la clé `theme.extend.colors` :

- **electric** (bleu) : 50 → 900
- **steel** (gris) : 50 → 900
- **carbon** (noir) : 50, 900, 950

Pour changer de teinte, modifiez les valeurs HEX et toute l'application s'adapte automatiquement.

---

## 📱 Responsive

Le site est conçu **mobile-first** et testé sur :

- 📱 Mobile (375px+) — menu drawer, layouts empilés, CTA full-width
- 📲 Tablette (768px+) — grilles 2 colonnes, espacements intermédiaires
- 💻 Desktop (1024px+) — grilles complètes, parallax actif, sticky sidebar

---

## 💡 Conseils pour la suite

1. **Favicon personnalisé** : remplacer l'utilisation directe de `logo.png` par un favicon dédié dans `app/icon.png` ou `app/favicon.ico`
2. **Analytics** : ajouter Google Analytics 4 ou Plausible dans `app/layout.tsx`
3. **Formulaire de contact** : si besoin d'un formulaire structuré, intégrer Resend / FormSpree
4. **Blog / Actualités** : créer un sous-dossier `app/blog/` avec MDX pour publier des articles SEO
5. **Catalogue produits** : transformer en e-commerce léger avec un CMS (Sanity, Contentful)

---

## 🛠️ Commandes utiles

```bash
npm run dev      # Développement local
npm run build    # Build de production
npm start        # Lancer le build
npm run lint     # Vérifier le code
```

---

## 📄 Licence

Code propriétaire développé pour **Mega Power Stock**.

---

**Mega Power Stock** · Distribution B2B · Sousse, Tunisie
📞 +216 99 919 127 · 📍 Rue Bir Haloul, Hammam Sousse
