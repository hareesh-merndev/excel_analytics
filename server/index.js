// Load environment variables first
import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import uploadRoutes from "./routes/upload.js";
import editRoute from "./routes/edit.js";
import insightRoutes from "./routes/insight.js";

const app = express();

// CORS: allow local dev and the deployed frontend
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://excelanalytics.netlify.app",
  ],
  credentials: true,
}));

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/edit", editRoute);
app.use("/api/insight", insightRoutes);

app.get("/api/ping", (req, res) => {
  res.json({ message: "Server is awake!" });
});

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("MONGODB_URI is not set");
  process.exit(1);
}

const connectWithRetry = () => {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log("✅ Connected to MongoDB Atlas"))
    .catch((err) => {
      console.error("❌ MongoDB connection error. Retrying in 5s...", err);
      setTimeout(connectWithRetry, 5000);
    });
};

connectWithRetry();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
