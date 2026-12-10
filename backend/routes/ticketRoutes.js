import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  createTicket,
  getEventTickets,
  updateTicket,
  deleteTicket
} from "../controllers/ticketController.js";

const router = express.Router();

router.use(protect);

router.post("/:eventId", createTicket);
router.get("/:eventId", getEventTickets);

router.put("/single/:ticketId", updateTicket);
router.delete("/single/:ticketId", deleteTicket);

export default router;
