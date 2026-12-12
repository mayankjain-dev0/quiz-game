import "dotenv/config";
import mongoose from "mongoose";

import Question from "./models/Question.js";

const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C++", "JavaScript", "Python"],
    answer: "JavaScript",
    order: 1,
  },
  {
    question: "Which library are we using to build this UI?",
    options: ["Django", "React", "Express", "Flask"],
    answer: "React",
    order: 2,
  },
  {
    question: "Which database are we using in MERN?",
    options: ["MySQL", "MongoDB", "Oracle", "SQLite"],
    answer: "MongoDB",
    order: 3,
  },
  {
    question: "What does CSS primarily control?",
    options: [
      "Database storage",
      "Server routing",
      "Page styling",
      "API requests",
    ],
    answer: "Page styling",
    order: 4,
  },
  {
    question: "Which technology helps us build the backend API?",
    options: ["HTML", "Express", "CSS", "Bootstrap"],
    answer: "Express",
    order: 5,
  },
];

async function seedQuestions() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const question of questions) {
      await Question.updateOne(
        { question: question.question },
        { $set: question },
        { upsert: true, runValidators: true }
      );
    }

    console.log("Five questions inserted or updated successfully!");
  } catch (error) {
    console.error("Failed to seed questions:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedQuestions();