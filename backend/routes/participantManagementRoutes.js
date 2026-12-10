
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getEventParticipants,
  getParticipantById,
  searchParticipants,
  filterParticipants,
  cancelParticipant,
  exportParticipantsCSV
} from "../controllers/participantManagementController.js";

const router = express.Router();

// All participant management routes require organization login
router.use(protect);

// Export participants to CSV
router.get("/:eventId/export", exportParticipantsCSV);


// Get all participants
router.get("/:eventId", getEventParticipants);

// Search participants
router.get("/:eventId/search", searchParticipants);

// Filter participants by status
router.get("/:eventId/filter", filterParticipants);

// Get one participant
router.get("/single/:participantId", getParticipantById);

// Cancel registration
router.put("/single/:participantId/cancel", cancelParticipant);

export default router;
