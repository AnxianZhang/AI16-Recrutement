# Infos

Livrable du TD 2:
Les fichiers statics se trouve dans **[./src/views/static](./src/views/static)**

Livrable du TD 1: 
1. le tableau des cas d'utilisation, digramme de cas d'utilisation, MDC et MLD se trouvent dans le dossier **[./documents](./documents)**
2. En ce qui concerne les maquettes du site, nous vous fournissons le lien du figma ci-après: **[Figma site de recrutement](https://www.figma.com/design/WEDm5Dz3t63o0AFoXf0ywS/AI16-recrutement-projet?node-id=0-1&t=2liRAMDGPvCOFg8r-1)**

___
# How to run project
## Configurations
### .env file
This file should be at the root of the project, and you need to specify the data bellow:
```dotenv
###############################################
# THIS FILE IN PRD SHOUNDN'T BE ON GIT        #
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
To enable HTTPS locally, you'll need to install openssl and create a certificate with a private key in ./src/.ssl directory, like bellow
```bash
openssl req -x509 -newkey rsa:2048 -keyout server.key -out server.crt -days 365 -nodes
```

## Set up
1. Install nodeJS, then download this repository
2. run this command to install package:
```bash
npm i
```
3. and finally launch the project locally in dev mode:
```bash
npm run start:dev
```

To deploy the server, you must perform the following operations
```bash
npm run build
npm run start
```

## TypeScript with express
For each package installed with npm, you may need to install the equivalent with TS to get the variable typing:
```bash
npm i @types/<package-name>
```