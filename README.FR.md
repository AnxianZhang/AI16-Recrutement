# Auteurs
TEA Steven  
ZHANG Anxian


# Table des matières
1. [Rendu de TDs](#rendu-de-tds)  
   1.1 [TD 1](#td-1)  
   1.2 [TD 2](#td-2)  
   1.3 [TD 3 & 4](#td-3-et-4)

2. [Rapport](#report)  
   2.1 [Introduction](#introduction)  
   2.2 [Technologies utilisées](#technologies-utilisées)  
   2.3 [Bonnes pratiques](#bonnes-pratiques)  
       2.3.1 [Réunions hebdomadaires](#réunions-hebdomadaires)  
       2.3.2 [Processus de développement avec Git](#processus-de-développement-avec-git)  
       2.3.3 [Convention de nommage](#convention-de-nommage)  
       2.3.4 [Structure des points d'entrées \& découplage](#structure-des-points-dentrées--découplage)  
       2.3.5 [Données spécifiques côté serveur](#données-spécifiques-côté-serveur)  

   2.4 [Aperçu de l'architecture du projet](#aperçu-de-larchitecture-du-projet)  
       2.4.1 [Communication entre front-end et back-end](#communication-entre-front-end-et-back-end)  
       2.4.2 [Choix de pagination](#choix-de-pagination)  
       2.4.3 [Architecture des dossiers](#architecture-des-dossiers)  

   2.5 [Comment lancer le projet](#comment-lancer-le-projet)  
       2.5.1 [Configurations](#configurations)  
           2.5.1.1 [Fichier .env](#fichier-env)  
           2.5.1.2 [Répertoire .ssl](#répertoire-ssl)  
       2.5.2 [Mise en place](#mise-en-place)  
       2.5.3 [TypeScript avec Express](#typescript-avec-express) 

---
# Rendu de TDs

## TD 1

1. Le diagramme et tableau de cas d'utilisation, Modèle Conceptuel de Données (MCD) et Modèle Logique de Données (MLD) sont disponibles dans le dossier suivant :
   **[./documents](./documents)**
2. À propos des maquettes du site, vous pouvez les visualiser via le lien Figma suivant :
   **[Figma – Recruitment Website](https://www.figma.com/design/WEDm5Dz3t63o0AFoXf0ywS/AI16-recrutement-projet?node-id=0-1&t=2liRAMDGPvCOFg8r-1)**

## TD 2
Les fichiers du site statique peuvent être trouver dans le dossier :
**[./src/views/static](./src/views/static)**

## TD 3 et 4
L'application entière a été développée, incluant certains aspects de sécurité comme le passage du HTTP en HTTPS, l'injection SQL, ou encore la gestion des attaques par force brute (pour voir plus allez dans: **[./documents](./documents)**).

# Rapport

## Introduction

Dans le cadre du cycle d'ingénieur, nous avons choisi l'UV AI16, lié au développement web (HTML5, CSS3, JavaScript, Node.js avec Express, EJS en tant que moteur de template et la sécurité basée sur les standard OWASP et Vue.js également).

Pour valider cet UV, nous devons passer 2 examens écrits ainsi qu'un projet à rendre, ayant pour thème, de développer un site de recrutement en ligne.

Ce site inclu trois rôles distincts : **administrateur**, **recruteur** et **candidat**, ayant chacun leurs fonctionnalités spécifiques.
Pour plus d'informations, vous pouvez vous référer au diagramme de cas d'utilisation ou bien au tableau disponible dans **[./documents](./documents)**, qui ont été crées à partir des spécifications de notre client (donc, le responsable de l'UV).

## Technologies utilisées

Dans le back-end, nous utilisons TypeScript au lieu d'un pur JavaScript, car TypeScript offre des fonctionnalités de typage, de meilleurs outils de développement (tel que IntelliSense comme complétion de code), et une maintenabilité améliorée, qui sont des fonctionnalités bienvenues pour le développement d'application web scalables.

Sur le moteur de template, nous utilisons Handlebars (HBS) à la place de EJS car, durant notre bachelor, nous avons déjà utilisé une technologie similaire (JSP, un moteur de template pour les applications Spring), et nous étions moins familier avec HBS.

## Bonnes pratiques

### Réunions hebdomadaires

Chaque **Jeudi**, nous faisons une réunion d'équipe pour :

* Présenter les nouvelles fonctionnalités implémentées
* Discuter des futures fonctions et améliorations possibles
* Partager des idées, retours ou des erreurs rencontrées

### Processus de développement avec Git

#### Stratégie de branche

* `feat/<nom-fonctionnalité>`: utilisé pour l'implémentation de nouvelles fonctionnalités dans notre application
* `fix/<fix-name>` or `update/<update-name>`: utilisé pour résoudre des bugs ou mettre à jour des fonctionnalités déjà existantes
* `main`: contient les versions prêtes en produtions, correspondant aux rendus des TDs
* `dev`: tout le développement commence ici. Après avoir ajouté une fonctionnalité ou une résolution d'erreur, il est fusionné dans la branche `dev` avec une merge request. Cela permet au second membre de voir les changements, comprendre la nouvelle fonctionnalité et le travail en cours

### Convention de nommage

* **Nom des fichiers**: utilise le kebab-case (`minuscule-séparée-par-tiret`)
* **Fonctions, variables, points d'entrée**: utilise le camelCase
* **Classes, énumérations, types**: utilise le PascalCase

### Structure des points d'entrées & découplage

* Nous séparons les **routes**, **controllers**, **services**, et **repositories**
* Chaque route doivent avoir son contrôleur dédié afin d'éviter des fichiers volumineux
* **Services** contiennent la logique métier et agissent comme des intermédiaires entre les contrôleurs et les repositories
* **Repositories** s'occupe de toutes les intérations avec la base de données et les requêtes SQL

### Données spécifiques côté serveur

Ces données sont définies et stockées dans un fichier d'environnement (.env) à la racine du projet (**[here is our template](#env-file)**).

## Aperçu de l'architecture du projet

### Communication entre front-end et back-end

Pour chaque appel à un point d'entrée, nous utilisons une fonction `fetch`. Par exemple, quand nous soumettons un formulaire pour créer une organisation, les données sont premièrement traitées par le front-end puis sont envoyés au server en utilisant une requête `fetch`.

Lors de la progression dans le développement, nous avons réalisé que énormément d'appel d'API suivent la même structure. Ainsi, pour amélioré la réusabilité du code et maintenabilité, nous avons refactoré ces appels dans une classe dédiée appelée api-call.

Pour la plupart des appels qui modifient le contenu de la page, nous manipulons directement le DOM au lieu de rafraîchir totalement la page. Cette approche améliore les performances en évitant des chargements complets et re-rendre uniquement les composants nécessaires en utilisant `<myDOMObject\>.innerHTMl` or `<myDOMObject\>.outerHTMl`.

### Choix de pagination

Pour la pagination, nous avons décidé de faire une pagination back-end, et puis rendre les données sur la page.
Par rapport à une pagination front-end, celui du back-end est plus sophistiqué, car nous évitons d'envoyer l'entièreté des données dans les pages. Dans le cadre de notre projet AI16, la pagination front-end aurait pu être viable car nous avons peu de données. Cependant, si nous envoyons des millions de données avec énorméments d'attributs par données, il serait plus difficile à traiter.

### Architecture des dossiers

Ce projet ne suit pas la structure de base générée par Express. À la place, il utilise une architecture personnalisée organisée par responsabilité qui correspondent à l'architecture MVC comme décrit ci-dessous :

#### Fichiers racines

* `app.ts` : Point d'entrée principal de l'application.
* `server.ts` : Initialisation et configuration de notre serveur HTTPS.
* `mitm-server.ts`: Man-in-the-middle (MITM) proxy server used for demonstration purposes. It intercepts HTTP traffic to
  highlight the lack of security in non-HTTPS connections (see more in: **[./documents](./documents/)**).
* `mitm-server.ts`: Un serveur proxy Man-in-the-middle (MITM) utilisé à des fins de démonstrations. Il intercepte le traffic HTTP pour montrer le manque de sécurité dans les connexions non-HTTPS (plus de détails dans **[./documents](./documents/)**).

#### /config

Contient tous les fichiers de configurations de l'application, tels que : 

* Variable d'environnement (`dotenv`)
* `handlebars`, notre moteur de template
* `morgan` configurations des logs de l'application
* d'autres paramètres de l'application ...

#### /controllers

Contient la logique exécutée par les routes. Les contrôleurs reçoivent et gèrent les requêtes HTTP, souvent en utilisant les fichiers `services`.

* `/routes` : contient les définitions des routes et des gestionnaires pour associer un chemin HTTP à une action de contrôleur.

#### /helpers

Fonctions utilitaires et logique partagée dans l'application.

* `/types` : définitions des types (interfaces TypeScript, énumération, etc...) utilisées par les helpers ou partagées globalement.

#### /middlewares

Contient des middlewares Express personnalisés, comme : 

* Redirection de pages
* Contrôle d'accès des routes
* Pagination des données

#### /models

Encapsule les données et la couche de logique métier.

* `/configs`: configurations spécifiques au modèle (connexion à la base de données, envoie de mails...)
* `/email-templates`: templates utilisées par les emails dans l'application (exemple : notifier un client pour une requête spécifique (création d'organisation))
* `/entities`: application entities (e.g., User, Organization, etc.)
    * `/schemas`: defines the structure and validation rules of the data expected by the controllers, we use it for form
      validation
* `/entities`: entités de l'application (User, Organization, etc...)
    * `/schemas`: définit la structure et les règles de validation des données attendues par le contrôleur, nous les utilisons pour la validation des données des formulaires.
* `/repositories`: implémente le couche d'accès aus données avec la base de données.
* `/services`: logique métier et orchestration entre le contrôleur et les repositories.

#### /scripts

Contient le code utilisé pour simuler une attaque web à des fins de tests et de démonstrations (brute force, scénarios de MITM).

#### /views

Templates front-end et assets pour le rendu côté serveur.

* `/images`: fichiers d'images.
* `/js`: fichiers JavaScript utilisés par les templates front-end (déclencher des évènements ou faire des appels d'API).
* `/layouts`: couche des templates partagée par les pages. Toutes les pages sont basées sur celle-ci.
* `/partials`: composants réutilisables (header, filter, card, ...).
* `/static`: publicly served static assets (in our case is the html pages that we've made on the 2ed TD).
* `/static`: assets statiques publics (dans notre cas, il s'agit de nos pages HTML que nous avons fait au deuxième TD).
* `/styles`: fichiers CSS utilisés pour le style.

# Comment lancer le projet

## Configurations

### Fichier .env

Ce fichier devrait être à la racine du projet, et vous devez spécifier les données ci-dessous :

```dotenv
###############################################
# THIS FILE IN PROD SHOUNDN'T BE ON GIT       #
###############################################

# Server infos
PORT=3000

# Datebase info
DATABASE_USER=
DATABASE_PASSWORD=
DATABASE_HOST=
DATABASE_NAME=

# JWT secret tokens
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=

# Mail sending service
EMAIL_SERVICE=
EMAIL_USER=
EMAIL_PASSWORD=

EMAIL_PLATEFORM=

# Directory where files uploaded by candidates will be stored
INBOX_DIRECTORY=
JOB_APPLICATION_DIRECTORY=
```

### Répertoire .ssl

Pour activer le HTTPS local, vous devez installer openssl et créer un certificat avec une clé privée dans le dossier ./src/.ssl, comme présenté ci-dessous :

```bash
openssl req -x509 -newkey rsa:2048 -keyout server.key -out server.crt -days 365 -nodes
```

## Mise en place

1. Installer NodeJS, puis télécharger ce dépôt
2. Lancer cette commande pour télécharger les dépendances

```bash
npm i
```

3. et enfin lancer le projet localement en mode développement:

```bash
npm run start:dev
```

Pour déployer le serveur, vous devez réaliser les opérations suivantes : 

```bash
npm run build
npm run start
```

## TypeScript avec Express

Pour chaque package installé avec npm, vous pouvez avoir besoin de télécharger l'équivalent avec TypeScript pour avoir le type des variables : 

```bash
npm i @types/<package-name>
```