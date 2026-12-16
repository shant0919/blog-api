import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
} from "../controllers/blog.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlogs);

router.route("/").post(verifyJWT, createBlog);

router.route("/:id").get(getBlogById);

router.route("/update").post(verifyJWT, updateBlog);

export default router;
