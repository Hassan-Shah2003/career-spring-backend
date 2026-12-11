import dotenv from "dotenv";
dotenv.config();
import cookieParser from "cookie-parser";
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import jobRoutes from "./routes/job.routes.js";
import { connectDB } from "./config/db/db.js";
// import { Cross } from "lucide-react";
import cors from "cors";
const app = express();
app.set("trust proxy", 1);

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});
app.get("/home", (req, res) => {
  return res.status(200).json({
    message: "i am coming from backend",
    sucess: true,
  });
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://career-spring.netlify.app",
      "https://career-spring-frontend.netlify.app", // naya URL
    ],
    credentials: true,
  }),
);
app.use(cookieParser());
// app.use(cors(corsOprion));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/v1/jobs", jobRoutes);
export default app;
