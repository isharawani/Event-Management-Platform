
import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createEvent,
  getMyEvents,
  getEventById,
  updateEvent,
  deleteEvent
} from "../controllers/eventController.js";

const router = express.Router();

// All event routes require authentication
router.use(protect);

router.post("/", createEvent);
router.get("/", getMyEvents);
router.get("/:id", getEventById);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

export default router;
