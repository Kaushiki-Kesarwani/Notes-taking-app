import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectionDB } from "./config/db.js";
import dotenv from "dotenv";
import ratelimiter from './middleware/rateLimiter.js'
import authRoutes from "./routes/auth.route.js"
import cors from "cors";
import cookieParser from "cookie-parser";


dotenv.config();

const app = express();
const port = process.env.PORT || 5002;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(ratelimiter); 

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ThinkBoard Backend is running 🚀",
  });
});
app.use("/api/auth",authRoutes);
app.use("/api/notes", notesRoutes);


connectionDB().then(() => {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
});
