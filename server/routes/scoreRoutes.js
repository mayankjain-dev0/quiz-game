import express from "express";
import Score from "../models/Score.js";

const router= express.Router();

router.post("/", async(req, res)=>{
    try{
        const {playerName, score, total}= req.body;

        if(!playerName || typeof score !== "number" || typeof total !== "number"){
            return res.status(400).json({message: "Invalid score data."});
        }

        const savedScore= await Score.create({playerName, score, total});

        res.status(201).json(savedScore);
    } catch(error){
        console.error("Error saving scores:", error.message);

        res.status(500).json({message: "Failed to save score."});
    }
});

router.get("/", async(req, res)=>{
    try{
        const scores= await Score.find()
        .sort({score: -1, createdAt: 1})
        .limit(10);

        res.json(scores);
    }catch(error){
        console.error("Error fetching scores:", error.message);

        res.status(500).json({message: "Failed to fetch scores"});
    }
});

export default router;