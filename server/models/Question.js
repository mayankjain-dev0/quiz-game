import mongoose from "mongoose";

const questionSchema= new mongoose.Schema(
{
    question: {
        type: String,
        required: true,
        unique: true,
    },
    
    options: {
        type: [String],
        required: true,
    },

    answer: {
        type: String,
        required: true,
    },

    order: {
        type: Number,
        required: true,
    },
},

{
    timestamps:true,
}
);

export default mongoose.model("Question",questionSchema);