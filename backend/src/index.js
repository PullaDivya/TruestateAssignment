import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import transactionsRouter from "./routes/transactions.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ FIXED MONGODB CONNECTION (SOLVES TLS ERROR)
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      retryWrites: true,
      w: "majority",
      serverSelectionTimeoutMS: 10000, // waits 10s instead of failing instantly
      tls: true                       // 🔥 REQUIRED FOR ATLAS
    });

    console.log("✅ MongoDB Connected Successfully!");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err);
  }
};

connectDB(); // call it

// Routes
app.use("/api/transactions", transactionsRouter);

// Health endpoint
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

