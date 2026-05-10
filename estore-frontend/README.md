# E-Store Frontend - Angular

## Prérequis
- **Node.js 18+** : [https://nodejs.org](https://nodejs.org)
- **Angular CLI** : installé globalement ou via npx

## Installation
```bash
cd estore-frontend
npm install
```

## Lancement
```bash
ng serve
# ou
npx ng serve
```
L'application démarre sur **http://localhost:4200**

## Structure du projet
```
src/app
├── core/
│   ├── guards/auth.guard.ts
│   └── services/
│       ├── auth.service.ts
│       ├── catalog.service.ts
│       ├── cart.service.ts
│       ├── order.service.ts
│       └── review.service.ts
├── shared/
│   └── navbar/navbar.component.ts
├── features/
│   ├── home/home.component.ts
│   ├── auth/
│   │   ├── login/login.component.ts
│   │   └── register/register.component.ts
│   ├── catalog/
│   │   ├── product-list/product-list.component.ts
│   │   └── product-detail/product-detail.component.ts
│   ├── cart/cart.component.ts
│   ├── orders/orders.component.ts
│   └── profile/profile.component.ts
├── app.module.ts
├── app-routing.module.ts
└── app.component.ts
```

## Pages / Routes
| Route | Composant | Accès |
|---|---|---|
| `/` | Accueil | Public |
| `/login` | Connexion | Public |
| `/register` | Inscription | Public |
| `/catalog` | Liste produits | Public |
| `/products/:id` | Détail produit + avis | Public |
| `/cart` | Panier | Authentifié |
| `/orders` | Historique commandes | Authentifié |
| `/profile` | Profil utilisateur | Authentifié |

## Technologies
- **Angular 17** avec modules
- **Bootstrap 5** pour le styling
- **Bootstrap Icons** pour les icônes
- **RxJS** pour la gestion asynchrone
- **FormsModule** pour les formulaires template-driven

## Connexion au backend
Le frontend communique avec le backend Spring Boot sur `http://localhost:8080`.
Le CORS est configuré côté backend pour accepter les requêtes depuis `http://localhost:4200`.
