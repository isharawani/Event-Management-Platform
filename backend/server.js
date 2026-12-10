
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import landingPageRoutes from "./routes/landingPageRoutes.js";
import registrationFormRoutes from "./routes/registrationFormRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import participantRoutes from "./routes/participantRoutes.js";
import participantManagementRoutes from "./routes/participantManagementRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Event Platform Backend is running!"
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Test routes
app.use("/api/test", testRoutes);

// Event routes
app.use("/api/events", eventRoutes);

// Landing page routes
app.use("/api/landing-pages", landingPageRoutes);

// Registration form routes
app.use("/api/registration-forms", registrationFormRoutes);

// Ticket routes
app.use("/api/tickets", ticketRoutes);

// Participant routes
app.use("/api/public", participantRoutes);

// Participant management routes
app.use("/api/participants", participantManagementRoutes);

// Dashboard routes
app.use("/api/dashboard", dashboardRoutes);


// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();
