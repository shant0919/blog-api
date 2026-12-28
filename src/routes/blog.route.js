import express from "express";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
} from "../controllers/blog.controller.js";
import {
  addComment,
  getCommentsForBlog,
} from "../controllers/comment.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlogs);

router.route("/").post(verifyJWT, createBlog);

router.route("/:id").get(getBlogById);

router.route("/:id").patch(verifyJWT, updateBlog);

router.route("/:id").delete(verifyJWT, deleteBlog);

router.route("/:id/comments").post(verifyJWT, addComment);

router.route("/:id/comments").get(getCommentsForBlog);

export default router;
