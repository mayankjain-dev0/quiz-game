import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import questionRoutes from "./routes/questionRoutes.js";
import scoreRoutes from "./routes/scoreRoutes.js";

const app= express();

const PORT= process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Quiz game API is running!");
});

app.use("/api/questions",questionRoutes);
app.use("/api/scores",scoreRoutes);

async function startServer(){
    try{
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connected to MongoDB successfully!");

        app.listen(PORT,()=>{
            console.log(`Server running at http://localhost:${PORT}`);
        });
    }catch(error){
        console.error("Sever startup failed!", error.message);
        process.exit(1);
    }
}

startServer();