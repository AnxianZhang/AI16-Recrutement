# Authors
TEA Steven  
ZHANG Anxian

# Summary

1. [TDs Submissions](#tds-submissions)  
   1.1 [TD 1](#td-1)  
   1.2 [TD 2](#td-2)  
   1.3 [TD 3 & 4](#td-3-and-4)

2. [Report](#report)  
   2.1 [Introduction](#introduction)  
   2.2 [Used Technologies](#used-technologies)  
   2.3 [Good Practices](#good-practices)  
       2.3.1 [Weekly Meeting](#weekly-meeting)  
       2.3.2 [Development Process with Git](#development-process-with-git)  
       2.3.3 [Naming Conventions](#naming-conventions)  
       2.3.4 [End-points Structure & Decoupling](#end-points-structure--decoupling)  
       2.3.5 [Server Specific Data](#server-specific-data)  

   2.4 [Project Architecture Overview](#project-architecture-overview)  
       2.4.1 [Communication Between Front-end and Back-end](#communication-between-front-end-and-back-end)  
       2.4.2 [Pagination Choice](#pagination-chose)  
       2.4.3 [Directories Architecture](#directories-architecture)  

   2.5 [How to Run Project](#how-to-run-project)  
       2.5.1 [Configurations](#configurations)  
           2.5.1.1 [.env File](#env-file)  
           2.5.1.2 [.ssl Directory](#ssl-directory)  
       2.5.2 [Set Up](#set-up)  
       2.5.3 [TypeScript with Express](#typescript-with-express)  

---
# TDs submissions

## TD 1

1. The Use Case Table, Use Case Diagram, Conceptual Data Model (CDM), and Logical Data Model (LDM) are available in the following folder:  
   **[./documents](./documents)**
2. Regarding the website mockups, you can view them via the following Figma link:  
   **[Figma – Recruitment Website](https://www.figma.com/design/WEDm5Dz3t63o0AFoXf0ywS/AI16-recrutement-projet?node-id=0-1&t=2liRAMDGPvCOFg8r-1)**

## TD 2
The static files can be found in:  
**[./src/views/static](./src/views/static)**

## TD 3 and 4
The entire application has been developed, including certain security aspects such as HTTP to HTTPS, SQL Injection, or even brute force management (to see more on the security, go to: **[./documents](./documents)**).

# Report

## Introduction

As part of our engineering degree program, we chose the AI16 course, which is related to web development (HTML5, CSS3, 
JavaScript, Node.js with Express, EJS as a templating engine, and web security based on OWASP standards and VUE.JS as a bonus).

To validate this course, we are required to complete two exams and a project. The subject of the project is to develop 
a recruitment website.

The website includes three roles: **admin**, **recruiter**, and **candidate**, each with specific features.  
For more details, please refer to the Use Case Diagram or the Use Case Table available in **[./documents](./documents)**,  
which were created based on the specifications and the requirements provided by the customer (i.e., the teacher).

## Used Technologies

On the back-end side, we used TypeScript instead of JavaScript because TypeScript provides typing features, better 
developer tooling (such as IntelliSense a code-completion), and improved maintainability, which are helpful in building scalable web applications.

For the templating engine, we used Handlebars (HBS) instead of EJS because, during our Bachelor's degree, we had already 
used something similar (the JSP templating engine), and we were less familiar with HBS.

## Good Practices

### Weekly Meeting

Every **Thursday**, we hold a team meeting to:

* Present newly implemented features
* Discuss upcoming features and improvements
* Share thoughts, feedback, or address any issues

### Development Process with git

#### Branching Strategy

* `feat/<feature-name>`: used for integrating new features into the application
* `fix/<fix-name>` or `update/<update-name>`: used for bug fixes or updates to existing features
* `main`: contains production-ready releases corresponding to a TD
* `dev`: all development starts here. After completing a feature or fix, it's merged into `dev` via a merge request.
  This allows others to see the changes, understand new functionality, with ongoing work.

### Naming Conventions

* **File names**: Use kebab-case (`lowercase-separated-with-dashes`)
* **Functions, variables, endpoints**: Use camelCase
* **Classes, enums, types**: Use PascalCase

### End-points Structure & Decoupling

* Separate **routes**, **controllers**, **services**, and **repositories**
* Each route should have its own dedicated controller to avoid large, bloated files
* **Services** contain the business logic and act as intermediaries between controllers and repositories
* **Repositories** handle all database interactions

### Server specific data

This data is defined and stored in an environment file (**[here is our template](#env-file)**).


## Project Architecture Overview

### Communication between front-end and back-end

For each endpoint call, we use the fetch method. For example, when submitting a form to create an organization, the data
is first handled on the front-end and then sent to the server using a fetch request.

As development progressed, we noticed that many API calls followed the same structure. To improve code reuse and
maintainability, we refactored these calls into a dedicated class called api-call.

For most calls that modify page content, we manipulate the DOM directly instead of refreshing the entire page. This
approach improves performance by avoiding full page reloads and re-rendering only the necessary components by
using `<myDOMObject\>.innerHTMl` or `<myDOMObject\>.outerHTMl`.

### Pagination chose
For the pagination, we decided to make a back-end pagination, and then send the rendered data to the page.
Compared to the front-end pagination, the back-end one is more sophisticated, because we don't send the whole data to the
dedicated pages. In the AI16 project, it would be fine because we don't have much data. However, on the other handle if
we send 1 millions data with 40 attributes for each data, it would be hard to handle...

### Directories architecture

This project does not follow the default /src-based structure generated by Express. Instead, it uses a custom
architecture organized by responsibility witch describe the MVC design pattern, as described below:

#### Root Files

* `app.ts`: Main application entry point.
* `server.ts`: HTTPS server initialization and configuration.
* `mitm-server.ts`: Man-in-the-middle (MITM) proxy server used for demonstration purposes. It intercepts HTTP traffic to
  highlight the lack of security in non-HTTPS connections (see more in: **[./documents](./documents/)**).

#### /config

Contains all application configuration files, such as:

* Environment variables setup (e.g., `dotenv`)
* `handlebars`, our template engines
* `morgan` configuration to make personnise logs
* Other app settings ...

#### /controllers

Contains the logic executed by the routes. Controllers receive and handle HTTP requests, often using services files.

* `/routes`: contains route definitions and handlers that map HTTP paths to controller actions.

#### /helpers

Utility functions and shared logic used across the app.

* `/types`: type definitions (TypeScript interfaces, enums, etc.) used by helpers or shared globally.

#### /middlewares

Contains custom Express middlewares, such as:

* page redirection
* route access handling
* data pagination

#### /models

Encapsulates the data and business logic layer.

* `/configs`: configurations specific to models (database connection, mail-transporter...)
* `/email-templates`: email templates used by the app (e.g., notify client for a specif request (creation,
  registration ...)).
* `/entities`: application entities (e.g., User, Organization, etc.)
    * `/schemas`: defines the structure and validation rules of the data expected by the controllers, we use it for form
      validation
* `/repositories`: implements the data access layer to interact with the database.
* `/services`: business logic and orchestration between controllers and repositories.

#### /scripts

Contains code used to simulate web attacks for testing and demonstration purposes (e.g., brute force, MITM scenarios).

#### /views

Front-end templates and assets for server-side rendering.

* `/images`: static image files.
* `/js`: JavaScript files used in front-end templates (trigger events, or api calls).
* `/layouts`: layout templates shared across pages views. All pages are based on it.
* `/partials`: reusable view components (e.g., header, filter, card, ...).
* `/static`: publicly served static assets (in our case is the html pages that we've made on the 2nd TD).
* `/styles`: CSS files used for styling.


# How to run project

## Configurations

### .env file

This file should be at the root of the project, and you need to specify the data bellow:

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

### .ssl directory

To enable HTTPS locally, you'll need to install `openssl` and create a certificate with a private key in `./src/.ssl`
directory, like bellow

```bash
openssl req -x509 -newkey rsa:2048 -keyout server.key -out server.crt -days 365 -nodes
```

## Set up

1. Install NodeJS, then download this repository
2. Run this command to install package:

```bash
npm i
```

3. Finally launch the project locally in dev mode:

```bash
npm run start:dev
```

To deploy the server, you must perform the following operations

```bash
npm run build
npm run start
```

## TypeScript with express

For each package installed with npm, you may need to install the equivalent with TypeScript to get the variable typing:

```bash
npm i @types/<package-name>
```