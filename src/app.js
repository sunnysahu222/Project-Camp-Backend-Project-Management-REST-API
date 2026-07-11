import express from 'express'; 
const app = express(); 
// basic configuration
app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended : true , limit: "16kb"}))
app.use(express.static("public"))
import cors from "cors";
// router 
import healthchdeckrouter from './routes/healthchek.routes.js';
app.use('/api/v1/healthcheck',healthchdeckrouter)
app.use(
  cors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(",")
      : ["http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  })
);

app.use(express.json());
app.get('/', (req, res) => { 
    return res.send('hello basecampy'); 
}); 
export  default app