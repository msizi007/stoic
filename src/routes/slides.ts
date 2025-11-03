import express from "express";
import fs from "fs";
import { loadSlides } from "../utils/loader.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Hello from Slides!" });
});

router.get("/variables", (req, res) => {
  const data = loadSlides("variables", [
    "python_intro.md",
    "variables.md",
    "variables2.md",
    "data_types.md",
    "comments.md",
    "why_python.md",
  ]);
  res.json(data);
});

export default router;
