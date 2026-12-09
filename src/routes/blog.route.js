import express from "express";
import { createBlog, getAllBlogs } from "../controllers/blog.contoller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlogs);

router.route("/").post(verifyJWT, createBlog);

export default router;
