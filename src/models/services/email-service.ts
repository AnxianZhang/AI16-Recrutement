import { SendMailOptions } from "nodemailer";
import { transporter } from "../configs/mail-transporter";

export const sendEmail = (mailOption: SendMailOptions): void => {
    transporter.sendMail(mailOption, (error, info) => {
        if(error) {
            console.error(error);
        } else {
            console.log('mail sent:', info.response);
        }
    })
}