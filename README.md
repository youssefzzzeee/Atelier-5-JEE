# Mise en place des web services basés sur RESTapi

Application web complète pour la gestion des stations-service et des prix journaliers des carburants.

**Backend:**
- Spring Boot 3.5.7
- Spring Data JPA
- H2 Database
- Lombok

**Frontend:**
- Angular 19
- Bootstrap 5
- Reactive Forms

- Gestion CRUD des stations (nom, ville, adresse)
- Gestion CRUD des carburants (nom, description)
- Gestion de l'historique des prix journaliers
- Interface utilisateur moderne et réactive
- API REST complète

### Backend
```bash
cd GestionStations
mvn spring-boot:run
```
L'API sera accessible sur `http://localhost:8080`

### Frontend
```bash
cd Client
npm install
npm start
```
L'application sera accessible sur `http://localhost:4200`

**Base de données**

Base de données H2 en mémoire.
Console H2: `http://localhost:8080/h2-console`
- URL: `jdbc:h2:mem:stations_db`
- Username: `sa`
- Password: (vide)
