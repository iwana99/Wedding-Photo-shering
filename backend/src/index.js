import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";


dotenv.config();

export const app = express();

app.use(helmet());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));
app.use(express.json({limit:"50mb"}));

app.get('/health',(req,res)=>{
    res.json({status:"ok"})
})