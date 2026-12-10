
import express from "express";

import {
  registerOrganization,
  loginOrganization
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerOrganization);
router.post("/login", loginOrganization);

export default router;
