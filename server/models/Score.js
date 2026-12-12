import mongoose from "mongoose";

const scoreSchema= new mongoose.Schema({
    playerName: {
        type: String,
        required: true,
        trim: true,
    },

    score: {
        type: Number,
        required: true,
    },

    total: {
        type: Number,
        required: true,
    },
},

{
    timestamps:true,
});

export default mongoose.model("Score",scoreSchema);