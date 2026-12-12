import express from "express";
import Question from "../models/Question.js";

const router= express.Router();

router.get("/", async(req, res)=>{
    try{
        console.log("Model name:", Question.modelName);
        console.log("Find function:", typeof Question.find);

        const query=Question.find(
            {},
            "question options order"
            ).sort({order:1});

        console.log("Query type:", query.constructor.name);
        
        const questions= await query;

        res.json(questions);
    }catch(error){
        console.error("Actual error:",error);

        res.status(500).json({
            message: error.message,
        });
    }
});

router.post("/check",async(req, res)=>{
    try{
        const {questionId, selectedOption}= req.body;

        const question= await Question.findById(questionId);

        if(!question){
            return res.status(404).json({message:"Question not found!"});
        }

        const isCorrect= question.answer===selectedOption;

        res.json({isCorrect});
    }catch(error){
        console.error("Error checking answers:",error.message);

        res.status(500).json({message:"Failed to check answers!x`"})
    }
})

export default router;