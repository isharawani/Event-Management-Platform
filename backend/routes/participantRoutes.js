
import express from "express";

import {
  getPublicEvent,
  registerParticipant
} from "../controllers/participantController.js";

const router = express.Router();

// Public route: Get published event details
router.get("/events/:slug", getPublicEvent);

// Public route: Register participant
router.post("/events/:slug/register", registerParticipant);

export default router;
