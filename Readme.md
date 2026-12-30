# Blog API

A RESTful API for a blogging platform. Users can register, log in, write and manage their own blog posts, and comment on posts. Protected routes use JWT access and refresh tokens, and only the author of a post or comment can modify or delete it.

## Features

- User registration, login, logout and current-user lookup
- JWT authentication with short-lived access tokens and rotating refresh tokens
- Password hashing with bcrypt
- Create, read, update and delete blog posts
- Owner-only update and delete (authorization), returning `403` for everyone else
- Comments on blog posts, with owner-only delete
- Deleting a blog also deletes its comments
- Centralized error handling with a consistent JSON response shape

## Tech Stack

- Node.js, Express 5
- MongoDB with Mongoose
- JSON Web Tokens (`jsonwebtoken`), `bcrypt`
- `dotenv` for configuration, `nodemon` for development

## Getting Started

### Prerequisites

- Node.js 18 or later
- A MongoDB database (a free MongoDB Atlas cluster works)

### Installation

```bash
git clone https://github.com/shant0919/blog-api.git
cd blog-api
npm install
cp .env.example .env
```

Open `.env` and fill in your values, then start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000` by default.

## API Endpoints

Base URL: `/api/v1`

Protected routes need the header `Authorization: Bearer <accessToken>`.

### Users

| Method | Endpoint               | Auth | Description                                                 |
| ------ | ---------------------- | ---- | ----------------------------------------------------------- |
| POST   | `/users/register`      | No   | Create a new account                                        |
| POST   | `/users/login`         | No   | Log in, returns user, access token and refresh token        |
| POST   | `/users/logout`        | Yes  | Log out and invalidate the stored refresh token             |
| GET    | `/users/current-user`  | Yes  | Get the logged-in user                                      |
| POST   | `/users/refresh-token` | No   | Exchange a refresh token (in the body) for a new token pair |

### Blogs

| Method | Endpoint     | Auth        | Description                                   |
| ------ | ------------ | ----------- | --------------------------------------------- |
| GET    | `/blogs`     | No          | List all published blogs, newest first        |
| POST   | `/blogs`     | Yes         | Create a blog (owner is taken from the token) |
| GET    | `/blogs/:id` | No          | Get one blog and increase its view count      |
| PATCH  | `/blogs/:id` | Yes (owner) | Update title and description                  |
| DELETE | `/blogs/:id` | Yes (owner) | Delete a blog and its comments                |

### Comments

| Method | Endpoint              | Auth        | Description                           |
| ------ | --------------------- | ----------- | ------------------------------------- |
| POST   | `/blogs/:id/comments` | Yes         | Add a comment to a blog               |
| GET    | `/blogs/:id/comments` | No          | List comments of a blog, newest first |
| DELETE | `/comments/:id`       | Yes (owner) | Delete your own comment               |

### Example requests

Register:

```json
POST /api/v1/users/register
{
  "username": "shantanu",
  "email": "shantanu@example.com",
  "fullName": "Shantanu Thawkar",
  "password": "your-password"
}
```

Create a blog:

```json
POST /api/v1/blogs
Authorization: Bearer <accessToken>
{
  "title": "My first post",
  "description": "Hello world"
}
```

### Response format

Success:

```json
{
  "statusCode": 200,
  "data": {},
  "message": "Success",
  "success": true
}
```

Error:

```json
{
  "statusCode": 404,
  "success": false,
  "message": "Blog not found",
  "errors": []
}
```

Common status codes: `400` invalid input or id, `401` missing or invalid token, `403` not the owner, `404` not found, `409` user already exists.

## Authentication Flow

1. Log in to receive an access token (short-lived) and a refresh token (long-lived).
2. Send the access token in the `Authorization` header for protected routes.
3. When the access token expires, send the refresh token to `POST /users/refresh-token` to get a new pair. Each refresh token can be used once, and the old one stops working (token rotation).
4. Logging out clears the stored refresh token, so it can no longer be used.

## Project Structure

```
src/
  controllers/   request handlers (user, blog, comment)
  db/            MongoDB connection
  middlewares/   verifyJWT, error handler
  models/        Mongoose schemas (User, Blog, Comment)
  routes/        route definitions
  utils/         ApiError, ApiResponse, asyncHandler
  index.js       app entry point
```

## Planned

- Pagination for the blog list
- Tests
- React frontend
