# Set up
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

# TypeScript with express
For each package installed with npm, you may need to install the equivalent with TS to get the variable typing:
```bash
npm i @types/<package-name>
```