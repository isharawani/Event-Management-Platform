
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  createRegistrationForm,
  getRegistrationForm,
  updateRegistrationForm
} from "../controllers/registrationFormController.js";

const router = express.Router();

// Protect all registration form routes
router.use(protect);

// Create registration form
router.post("/:eventId", createRegistrationForm);

// Get registration form
router.get("/:eventId", getRegistrationForm);

// Update registration form
router.put("/:eventId", updateRegistrationForm);

export default router;
