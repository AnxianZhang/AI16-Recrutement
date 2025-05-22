import { Express } from 'express';
import { create } from 'express-handlebars';
import { join } from 'path';
import { HandlebarsHelpers } from "../helpers/handlebars-helpers";

export const configureHandlebars = (app: Express): void => {
    const viewsPath: string = join(process.cwd(), 'src', 'views');

    const handlebars = create({
        // get by default the main.hbs file in ./views/layouts, same for partials
        defaultLayout: 'main',
        extname: '.hbs',
        helpers: HandlebarsHelpers,
    });

    app.engine('hbs', handlebars.engine);
    app.set('view engine', 'hbs');
    app.set('views', viewsPath);
};
