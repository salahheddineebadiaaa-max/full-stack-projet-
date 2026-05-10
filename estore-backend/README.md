# E-Store Backend - Spring Boot, JPA, MongoDB

## Prérequis
- **Java 17+**
- **Maven 3.8+**
- **MySQL 8+** (serveur en cours d'exécution)
- **MongoDB 6+** (serveur en cours d'exécution)

## Configuration

### MySQL
Créer la base de données (automatique si `createDatabaseIfNotExist=true`) :
```sql
CREATE DATABASE IF NOT EXISTS estore_db;
```

### MongoDB
MongoDB doit être accessible sur `localhost:27017`. La base `estore_mongodb` sera créée automatiquement.

### Fichier de configuration
Modifier `src/main/resources/application.properties` si nécessaire :
- `spring.datasource.username` : utilisateur MySQL (défaut: `root`)
- `spring.datasource.password` : mot de passe MySQL (défaut: vide)
- `spring.data.mongodb.uri` : URI MongoDB

## Lancement
```bash
cd estore-backend
mvn spring-boot:run
```
Le serveur démarre sur **http://localhost:8080**

## Comptes de test
| Email | Mot de passe | Nom |
|---|---|---|
| ahmed@estore.com | password123 | Ahmed Benali |
| fatima@estore.com | password123 | Fatima Zahra |

## API REST

### Auth
| Méthode | URI | Description |
|---|---|---|
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion |

### Users
| Méthode | URI | Description |
|---|---|---|
| GET | `/api/users/{id}` | Consulter profil |
| PUT | `/api/users/{id}/profile` | Modifier profil |

### Catalog
| Méthode | URI | Description |
|---|---|---|
| GET | `/api/categories` | Lister catégories |
| POST | `/api/categories` | Créer catégorie |
| GET | `/api/products` | Lister produits |
| GET | `/api/products?categoryId=X` | Filtrer par catégorie |
| GET | `/api/products?search=keyword` | Rechercher |
| GET | `/api/products/{id}` | Détail produit |
| POST | `/api/products` | Créer produit |

### Inventory
| Méthode | URI | Description |
|---|---|---|
| GET | `/api/inventory/product/{productId}` | Consulter stock |
| PUT | `/api/inventory/product/{productId}?quantity=X` | Modifier stock |

### Shopping (Panier)
| Méthode | URI | Description |
|---|---|---|
| GET | `/api/cart/{userId}` | Consulter panier |
| POST | `/api/cart/add` | Ajouter au panier |
| PUT | `/api/cart/update` | Modifier quantité |
| DELETE | `/api/cart/remove/{itemId}` | Supprimer ligne |

### Billing (Commandes)
| Méthode | URI | Description |
|---|---|---|
| POST | `/api/orders` | Valider commande |
| GET | `/api/orders/user/{userId}` | Historique |
| GET | `/api/orders/{id}` | Détail commande |

### Reviews (MongoDB)
| Méthode | URI | Description |
|---|---|---|
| POST | `/api/reviews` | Créer un avis |
| GET | `/api/reviews/product/{productId}` | Avis d'un produit |
| GET | `/api/reviews/user/{userId}` | Avis d'un utilisateur |

## Structure du projet
```
src/main/java/com/estore
├── customer/        (entity, dto, repository, service, controller)
├── catalog/         (entity, dto, repository, service, controller)
├── inventory/       (entity, repository, service, controller)
├── shopping/        (entity, dto, repository, service, controller)
├── billing/         (entity, dto, repository, service, controller)
├── review/          (document, repository, service, controller)  [MongoDB]
├── shared/exception (GlobalExceptionHandler, exceptions)
├── config/          (CorsConfig, DataInitializer)
└── EstoreApplication.java
```
