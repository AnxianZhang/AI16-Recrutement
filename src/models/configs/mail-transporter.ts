import { createTransport } from 'nodemailer';
import { EMAIL_PASSWORD, EMAIL_SERVICE, EMAIL_USER } from '../../configs/env-constants';

export const transporter = createTransport({
    service: EMAIL_SERVICE,
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASSWORD
    }
});
