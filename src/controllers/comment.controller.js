import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { Comment } from "../models/comment.model.js";
import mongoose from "mongoose";
import { Blog } from "../models/blog.model.js";

const addComment = asyncHandler(async (req, res) => {
  const blog_id = req.params.blogId;

  if (!mongoose.isValidObjectId(blog_id)) {
    throw new ApiError(400, "Invalid blog id");
  }

  const blog = await Blog.findById(blog_id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  const { content } = req.body;

  if (typeof content !== "string" || content.trim() === "") {
    throw new ApiError(400, "content field is required");
  }

  const comment = await Comment.create({
    content,
    blog: blog_id,
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, comment, "Comment added successfully"));
});

const getCommentsForBlog = asyncHandler(async (req, res) => {
  const blog_id = req.params.blogId;

  if (!mongoose.isValidObjectId(blog_id)) {
    throw new ApiError(400, "Invalid blog id");
  }

  const blog = await Blog.findById(blog_id);

  if (!blog) {
    throw new ApiError(404, "Blog not found");
  }

  const comments = await Comment.find({ blog: blog_id })
    .sort({ createdAt: -1 })
    .populate("owner", "username fullName");

  return res
    .status(200)
    .json(new ApiResponse(200, comments, "comments fetched successfully"));
});

const deleteComment = asyncHandler(async (req, res) => {
  const comment_id = req.params.id;

  if (!mongoose.isValidObjectId(comment_id)) {
    throw new ApiError(400, "Invalid comment id");
  }

  const comment = await Comment.findById(comment_id);

  if (!comment) {
    throw new ApiError(404, "Comment not found");
  }

  if (comment.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not allowed to delete this comment");
  }

  await comment.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Comment deleted successfully"));
});

export { addComment, getCommentsForBlog, deleteComment };
