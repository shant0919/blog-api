import express from "express";
import {
  addComment,
  getCommentsForBlog,
  deleteComment,
} from "../controllers/comment.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/:blogId/comments").post(verifyJWT, addComment);

router.route("/:blogId/comments").get(getCommentsForBlog);

router.route("/:id").delete(deleteComment);

export default router;
