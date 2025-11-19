# Hub Personnel - Portfolio

Un site web personnel dynamique construit avec Next.js, TypeScript et Tailwind CSS pour centraliser vos rôles, projets, expériences et contacts.

## 🚀 Stack Technique

- **Framework**: Next.js 14 (App Router)
- **Langage**: TypeScript
- **Styling**: Tailwind CSS
- **Architecture**: Composants réutilisables + Fichiers de données

## 📦 Installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### 3. Autres commandes disponibles

```bash
# Créer une version de production
npm run build

# Lancer le serveur de production
npm run start

# Linter le code
npm run lint
```

## 📁 Structure du Projet

```
clavel-hub/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/            # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Section.tsx
│   ├── Card.tsx
│   ├── RoleCard.tsx
│   ├── ProjectCard.tsx
│   ├── ExperienceCard.tsx
│   ├── ContactLinks.tsx
│   └── SkillsCloud.tsx
├── data/                  # Fichiers de données
│   ├── profile.ts         # Informations personnelles
│   ├── roles.ts           # Rôles (MABB, VEA, VENA)
│   ├── projects.ts        # Projets
│   ├── experiences.ts     # Expériences professionnelles
│   ├── education.ts       # Formations
│   ├── links.ts           # Liens de contact
│   └── skills.ts          # Compétences
└── types/                 # Types TypeScript
    └── index.ts           # Définitions de types
```

## ✏️ Personnalisation

### Modifier vos informations

Pour personnaliser le site, éditez simplement les fichiers dans le dossier `/data` :

1. **Profile** (`data/profile.ts`): Nom, titre, bio, localisation
2. **Rôles** (`data/roles.ts`): MABB, VEA, VENA ou autres organisations
3. **Projets** (`data/projects.ts`): Vos réalisations
4. **Expériences** (`data/experiences.ts`): Parcours professionnel
5. **Formation** (`data/education.ts`): Parcours académique
6. **Compétences** (`data/skills.ts`): Technologies et outils
7. **Contacts** (`data/links.ts`): Liens réseaux sociaux et email

**Aucune modification de code n'est nécessaire !** Tous les composants sont génériques et s'adaptent automatiquement aux données.

### Personnaliser les couleurs

Les couleurs des rôles peuvent être modifiées dans `data/roles.ts` en changeant la propriété `color`.

Les couleurs Tailwind peuvent être personnalisées dans `tailwind.config.ts`.

## 🎨 Composants Disponibles

- **Header**: Navigation fixe en haut
- **Footer**: Pied de page avec copyright
- **Section**: Container pour organiser le contenu
- **Card**: Carte générique réutilisable
- **RoleCard**: Carte spécifique pour afficher les rôles
- **ProjectCard**: Carte pour les projets avec technologies
- **ExperienceCard**: Carte pour les expériences professionnelles
- **ContactLinks**: Liens de contact avec icônes
- **SkillsCloud**: Affichage des compétences par catégorie

## 🌐 Déploiement

### Vercel (Recommandé)

Le moyen le plus simple de déployer votre site Next.js est d'utiliser [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

### Autres plateformes

Le site peut également être déployé sur:
- Netlify
- AWS Amplify
- Digital Ocean
- Votre propre serveur

## 📝 License

MIT - Libre d'utilisation et de modification
