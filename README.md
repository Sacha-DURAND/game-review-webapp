# 🎮 GameReviews

Plateforme complète pour découvrir, cataloguer et critiquer les jeux vidéo. Combinez les tendances mondiales via l'API IGDB avec votre catalogue personnel pour des avis détaillés et une gestion centralisée.

---

## 🚀 Fonctionnalités

- ✅ **Authentification sécurisée** — Inscription/connexion avec Bcrypt et tokens JWT
- ✅ **Catalogue hybride** — Tendances mondiales (API IGDB) + catalogue personnel local
- ✅ **Système d'avis** — Notation sur 20 et critiques textuelles détaillées
- ✅ **Espace personnel** — Tableau de bord avec tous vos avis et gestion de profil
- ✅ **Interface administrateur** — Gestion des jeux, statistiques et système de notes interne
- ✅ **Stockage local des images** — Couvertures téléchargées pour indépendance des API externes

---

## 🛠️ Stack Technique

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React.js • Vite • React Router • Context API |
| **Backend** | Node.js • Express.js |
| **Base de données** | PostgreSQL |
| **Style** | CSS3 (Variables, Flexbox, Grid) |

---

## 📦 Installation et Configuration

### 1️⃣ Prérequis

- Node.js (v16+)
- PostgreSQL (v12+)
- Clé API IGDB (Client ID et Client Secret)

### 2️⃣ Récupération du projet

```bash
git clone https://github.com/Sacha-DURAND/game-review-webapp.git
cd game-reviews
```

### 3️⃣ Configuration du Backend

```bash
cd backend
npm install
```

Créez un fichier `.env` dans le dossier `backend` :

```env
DB_USER=votre_user_postgres
DB_PASSWORD=votre_mot_de_passe
DB_HOST=localhost
DB_PORT=5432
DB_NAME=game_reviews_db
JWT_SECRET=votre_phrase_secrete_ultra_longue
IGDB_CLIENT_ID=votre_client_id
IGDB_CLIENT_SECRET=votre_client_secret
PORT=5000
```

### 4️⃣ Initialisation de la Base de Données

```bash
psql -U postgres -d game_reviews_db -f backend/sql.sql
```

### 5️⃣ Configuration du Frontend

```bash
cd ../frontend
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`

---

## 📂 Structure du Projet

```
game-reviews/
├── backend/
│   ├── config/              # Configuration base de données
│   ├── middleware/          # Authentification et autorisation
│   ├── Routes/              # Endpoints API
│   │   ├── AuthRoutes.js    # Gestion utilisateurs
│   │   ├── UserRoutes.js    # Profils utilisateurs
│   │   ├── GamesRoutes.js   # Gestion des jeux
│   │   ├── AdminRoutes.js   # Routes administrateur
│   │   └── igdb.js          # Intégration API IGDB
│   ├── uploads/             # Stockage local des images
│   ├── sql.sql              # Schéma base de données
│   ├── index.js             # Point d'entrée serveur
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   ├── context/         # Context API (authentification, état global)
│   │   ├── pages/           # Pages principales
│   │   ├── App.jsx          # Routage principal
│   │   ├── main.jsx         # Point d'entrée
│   │   ├── App.css
│   │   └── index.css
│   ├── public/              # Assets statiques
│   ├── vite.config.js       # Configuration Vite
│   ├── package.json
│   └── index.html
│
└── README.md
```

---

## 🔐 Authentification

L'application utilise JWT (JSON Web Tokens) pour la gestion des sessions :

- Les tokens sont stockés dans le localStorage du navigateur
- Chaque requête API inclut le token dans l'en-tête `Authorization`
- Les mots de passe sont hachés avec Bcrypt (non réversible)

---

## 🎮 API IGDB

Integration de l'API IGDB pour accéder à une base de données complète de jeux vidéo :

- Recherche et tendances mondiales
- Métadonnées détaillées par jeu
- Couvertures et artwork

---



## 👨‍💻 Auteur

Sacha Durand - [GitHub](https://github.com/Sacha-DURAND)