import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
} from "../controllers/blog.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlogs);

router.route("/").post(verifyJWT, createBlog);

router.route("/:id").get(getBlogById);

export default router;
