import express from "express";
import { createBlog, getAllBlog } from "../controllers/blog.contoller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/").get(getAllBlog);

router.route("/").post(verifyJWT, createBlog);

export default router;
