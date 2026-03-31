import express from "express";
import {   registerUser,   loginUser,   forgotPassword ,  getAllUsers,  updateUser,  deleteUser,  getProfile} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);

router.get("/",protect, getAllUsers);
router.get("/profile",protect, getProfile);


router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
