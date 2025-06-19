import multer from "multer";
import { INBOX_DIRECTORY } from "./env-constants";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, INBOX_DIRECTORY);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

export const upload = multer({ storage: storage });