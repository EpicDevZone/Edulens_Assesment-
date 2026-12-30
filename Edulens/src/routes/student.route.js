import express from "express";
import studentControllers from "../controllers/student.controller.js";

const router = express.Router();

router.post("/:id/updates", studentControllers.updateStudentProfile);
router.get("/:id/profile", studentControllers.getStudentById);

export default router;
