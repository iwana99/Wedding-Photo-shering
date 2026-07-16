import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import {EventRoute} from "./routes/event.route.js";
import {PhotoRoute} from "./routes/photo.route.js";
import {directUploadRoute} from './routes/directUpload.route.js'
import { clerkMiddleware } from "@clerk/express";

dotenv.config();

export const app = express();

app.use(helmet());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));
app.use(express.json({limit:"50mb"}));
app.use(clerkMiddleware());

app.use('/api/events',EventRoute);
app.use('/api/photo',PhotoRoute);
app.use('/api/upload',directUploadRoute)
app.get('/health',(req,res)=>{
    res.json({status:"ok"})
})