import { createTransport } from 'nodemailer';
import { EMAIL_PASSWORD, EMAIL_SERVICE, EMAIL_USER } from '../../configs/env-constants';
import hbs from 'nodemailer-express-handlebars';
import path from 'path';

export const transporter = createTransport({
    service: EMAIL_SERVICE,
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASSWORD
    }
});

transporter.use("compile", hbs({
    viewEngine: {
        extname: ".hbs",
        layoutsDir: path.join(__dirname, "..", "email-templates"),
        defaultLayout: false,
    },
    viewPath: path.join(__dirname, "..", "email-templates"),
    extName: ".hbs",
}));

