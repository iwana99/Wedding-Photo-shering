import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import {EventRoute} from "./routes/event.route.js";
import {PhotoRoute} from "../src/routes/photo.route.js";

dotenv.config();

export const app = express();

app.use(helmet());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));
app.use(express.json({limit:"50mb"}));

app.use('api/event',EventRoute);
app.use('api/photo',PhotoRoute);
app.get('/health',(req,res)=>{
    res.json({status:"ok"})
})