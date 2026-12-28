import { setServers } from "node:dns";

// Force Google (8.8.8.8) and Cloudflare (1.1.1.1) DNS
setServers(["1.1.1.1", "8.8.8.8"]);

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./db/index.js";
import userRouter from "./routes/user.route.js";
import blogRouter from "./routes/blog.route.js";
import commentRouter from "./routes/comment.route.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`App is listening on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
    console.log("MongoDB connection failed!");
  });

app.use("/api/v1/users", userRouter);
app.use("/api/v1/blogs", blogRouter);
app.use("/api/v1/comments", commentRouter);
app.use(errorHandler);
