// import express from 'express';
import app from './app.js';
import dotenv from 'dotenv';
import connectdb from './db/index.js';
dotenv.config({
    path: './.env'
});
console.log("MONGO_URI:", process.env.MONGO_URI);
// const app=express();
const PORT=process.env.PORT || 8000;
// app.get('/',(req,res)=>{
//     res.send('Hello Friends');

// });
// app.get('/instagram',(req,res)=>{
//     res.send('Welcome to Instagram');
// });
connectdb().then(()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT,()=>{
    console.log(`Server is running on port https://localhost:${PORT}`);
    })

}).catch((error)=>{
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
});


// let myusername=process.env.name;
// console.log("Username:", myusername);
// console.log("Start of Backend Project");

