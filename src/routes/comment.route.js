import express from "express";
import { deleteComment } from "../controllers/comment.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/:id").delete(verifyJWT, deleteComment);

export default router;
