import mongoose from 'mongoose'
import dotenv from 'dotenv'


dotenv.config();

const PORT = process.env.PORT;
const MONGOURL = process.env.MONGO_URL;

if (!MONGOURL) {
    throw new Error('MONGO_URL environment variable is not defined');
}

export const dbConnect = () => {
mongoose
    .connect(MONGOURL)
    .then(() => {
        console.log('Database are Connected');
    })
    .catch((error) => console.log(error));
}