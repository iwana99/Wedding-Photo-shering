import {app} from '../src/index.js';
import dotenv from 'dotenv'
import {connectDB} from './config/db.js'
import {configCloudinary} from './config/cloudinary.js'

dotenv.config();



async function startServer () {
     await connectDB(process.env.MONGODB_URI)
     configCloudinary()
    app.listen(process.env.PORT, () => {
       
        console.log(`Server running on port ${process.env.PORT}`);
    });
}
startServer().catch(
    (error) => {
        console.error(error);
        process.exit(1);
    }
);