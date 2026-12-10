
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createLandingPage,
  getLandingPage,
  updateLandingPage
} from "../controllers/landingPageController.js";

const router = express.Router();

// All landing page routes require authentication
router.use(protect);

// Create landing page
router.post("/:eventId", createLandingPage);

// Get landing page
router.get("/:eventId", getLandingPage);

// Update landing page
router.put("/:eventId", updateLandingPage);

export default router;
