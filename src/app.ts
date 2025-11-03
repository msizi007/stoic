// imports
import express from "express";
import path from "path";
import quizRouter from "./routes/quizzes.js";
import slidesRoutes from "./routes/slides.js";

const app = express();

// MIDDLEWARE
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/quizzes", quizRouter);
app.use("/api/slides", slidesRoutes);

export default app;
