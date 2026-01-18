import express from "express";
import { PORT } from "./src/config/env.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./src/config/db.js";
import { errorhandler } from "./src/middlewares/error.middleware.js";
import authRoutes from "./src/routes/auth.routes.js";
import patientRoutes from "./src/routes/patient.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import doctorRoutes from "./src/routes/doctor.routes.js";
import openAiRoutes from "./src/routes/openai.routes.js";
import publicRoutes from "./src/routes/public.routes.js";
import paymentRoutes from "./src/routes/payment.routes.js";

// Initialize express app
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000", // Example frontend URL (React dev server)
    credentials: true, // Allow cookies and auth headers
  })
);
app.use("/api/auth", authRoutes);
app.use("/api/openai", openAiRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/public", publicRoutes);
app.use(errorhandler);

app.listen(PORT, async (req, res) => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await connectDB();
});
