import express from "express";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
} from "../controllers/blog.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlogs);

router.route("/").post(verifyJWT, createBlog);

router.route("/:id").get(getBlogById);

router.route("/:id").post(verifyJWT, updateBlog);

router.route("/:id").delete(verifyJWT, deleteBlog);

export default router;
