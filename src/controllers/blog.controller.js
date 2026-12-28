import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { Blog } from "../models/blog.model.js";
import { Comment } from "../models/comment.model.js";
import mongoose from "mongoose";

const createBlog = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (
    [title, description].some(
      (field) => typeof field !== "string" || field.trim() === "",
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  const blog = await Blog.create({
    title,
    description,
    isPublished: true,
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, blog, "Blog created Successfully"));
});

const getAllBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ isPublished: true })
    .sort({ createdAt: -1 })
    .populate("owner", "username fullName");

  return res
    .status(200)
    .json(new ApiResponse(200, blogs, "Blogs fetched successfully"));
});

const getBlogById = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, "Invalid blog id");
  }

  const blog = await Blog.findById(id).populate("owner", "username fullName");

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  if (!blog.isPublished) {
    throw new ApiError(404, "Blog is not published");
  }

  blog.views += 1;
  await blog.save();

  return res
    .status(200)
    .json(new ApiResponse(200, blog, "Blog fetched successfully"));
});

const updateBlog = asyncHandler(async (req, res) => {
  // take input from body
  const { title, description } = req.body;

  // validate title and description
  if (
    [title, description].some(
      (field) => typeof field !== "string" || field.trim() === "",
    )
  ) {
    throw new ApiError(400, "All fields are required");
  }

  // find blog
  const blog_id = req.params.id;

  if (!mongoose.isValidObjectId(blog_id)) {
    throw new ApiError(400, "Invalid blog id");
  }

  const blog = await Blog.findById(blog_id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  if (blog.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to update this blog");
  }

  //update blog
  blog.title = title;
  blog.description = description;
  await blog.save();

  return res
    .status(200)
    .json(new ApiResponse(200, blog, "Blog updated successsfully"));
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog_id = req.params.id;

  if (!mongoose.isValidObjectId(blog_id)) {
    throw new ApiError(400, "Invalid blog id");
  }

  const blog = await Blog.findById(blog_id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  if (blog.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to delete this blog");
  }

  await Comment.deleteMany({ blog: blog_id });

  await blog.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Blog deleted successfully"));
});

export { createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog };
