import express from "express";
import fs from "fs";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Hello from Quizzes!" });
});

router.get("/variables", (req, res) => {
  const data = fs.readFileSync("public/quizes/variables.json", "utf-8");
  res.json(JSON.parse(data));
});

export default router;
