# ConfTech – Gestion des conférences (Angular)

Application Angular de gestion des conférences réalisée en classe (Esprit, 2026-2027).

🌐 **Site en ligne :** https://projet-angular-five.vercel.app

La page d'accueil affiche une liste statique de conférences (image, titre, date, adresse, places disponibles), mise en forme avec Bootstrap 5.

![Page d'accueil](capture-home.png)

---

## Prosit 1 – Le stack technologique

**Question centrale :** comment choisir les technologies les plus adaptées pour développer une application Angular de gestion des conférences répondant aux besoins fonctionnels et techniques du projet ?

### 1. Front-end

**Avantages d'Angular**
- Structure solide et organisée : composants, services, routage, injection de dépendances.
- Framework complet : routeur, formulaires, `HttpClient`, tests et CLI sont fournis, sans bibliothèque à ajouter.
- Data binding (interpolation `{{ }}`, `[propriété]`, `(événement)`, `[(ngModel)]` bidirectionnel).
- TypeScript : typage fort, erreurs détectées à la compilation.
- Adapté aux applications de taille moyenne à grande, maintenu par Google.

**Standalone ou NgModules ?**
Les composants **Standalone** sont la recommandation officielle pour les nouveaux projets. Les NgModules servent surtout à la compatibilité avec les anciennes applications.
➡️ Ce projet utilise uniquement des composants Standalone : chaque composant déclare ses dépendances dans `imports: [...]` et il n'y a aucun `NgModule`.

### 2. Communication avec le serveur

- **Protocole :** HTTP (HTTPS en production), avec des données échangées en JSON.
- **Communication avec l'API :** via le service `HttpClient` d'Angular, configuré avec `provideHttpClient()` dans `app.config.ts`. Il permet les appels REST `GET`, `POST`, `PUT` et `DELETE` vers le backend.

### 3. Gestion des données – Backend

Choix : **Spring Boot**. Alternatives possibles : Symfony, Node.js/Express, NestJS, ASP.NET Core.
- Permet de créer rapidement une API REST (`@RestController`).
- Écosystème mature : Spring Data JPA pour l'accès aux données, Spring Security pour l'authentification.
- Très utilisé en entreprise et étudié à Esprit.

### 4. Base de données

Choix : **PostgreSQL**. Alternatives possibles : MySQL, MariaDB, MongoDB.
- Les données sont relationnelles : une conférence a des participants et des réservations.
- Base fiable, open source et gratuite, qui gère bien les transactions. C'est important pour ne pas dépasser le nombre de places disponibles.
- Intégration directe avec Spring Data JPA.

### Tableau du stack technologique

| Couche | Technologie proposée | Rôle |
|---|---|---|
| Front-end | Angular 21 Standalone + Bootstrap 5 | Interface utilisateur |
| Serveur frontend | Vite (via `ng serve`) | Serveur de développement, rechargement à chaud |
| Communication | HttpClient (HTTP / JSON) | Appels REST |
| Backend | Spring Boot | API REST, logique métier |
| Base de données | PostgreSQL | Stockage des données |
| Hébergement | Vercel (frontend) | Mise en ligne de l'application |

### Schéma de l'architecture

![Schéma de l'architecture](docs/architecture.svg)

```mermaid
flowchart LR
    U["Navigateur de l'utilisateur"] <--> F["Frontend<br/>Angular 21 Standalone"]
    F -- "HTTP : GET / POST / PUT / DELETE" --> B["Backend<br/>Spring Boot – API REST"]
    B -- "Réponses JSON" --> F
    B <-- "Requêtes SQL (JPA)" --> D[("Base de données<br/>PostgreSQL")]
```

---

## Lancer le projet

```bash
npm install
ng serve
```

Ouvrir ensuite `http://localhost:4200/`.

| Commande | Rôle |
|---|---|
| `ng serve` | Serveur de développement (Vite) |
| `ng build` | Build de production dans `dist/Frontend/browser` |
| `ng test` | Tests unitaires (Vitest) |

## Structure

```
src/app/
├── app.ts / app.html        Composant racine (header + home + footer)
├── pages/home/              Composant Home : liste des conférences
└── shared/
    ├── header/              Barre de navigation
    └── footer/              Pied de page
```
