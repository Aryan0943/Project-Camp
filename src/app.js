import express, { urlencoded } from 'express';
import cors from 'cors';

const app=express();
app.get('/',(req,res)=>{
    res.send('Hello Friends');
});
app.use(express.json({limit:'16kb'}));
app.use(urlencoded({extended:true, limit:'16kb'}));
app.use(express.static('public'));

app.use(cors({
    origin:process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials:true,
    methods:['GET','POST','PUT','DELETE'],
    allowedHeaders:['Content-Type','Authorization'] 
}));

import healthCheckRouter from './routes/healthCheck.route.js';
app.use('/api/v1/health', healthCheckRouter);
export default app;