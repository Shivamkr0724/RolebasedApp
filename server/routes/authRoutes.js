import express from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Protected routes
router.get(
  "/admin",
  protect,
  authorizeRoles("admin", "superadmin"),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

router.get(
  "/superadmin",
  protect,
  authorizeRoles("superadmin"),
  (req, res) => {
    res.json({ message: "Welcome Super Admin" });
  }
);

router.get(
  "/user",
  protect,
  authorizeRoles("user", "admin", "superadmin"),
  (req, res) => {
    res.json({ message: "Welcome User" });
  }
);

export default router;
