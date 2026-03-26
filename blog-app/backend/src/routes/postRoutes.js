const express = require("express");
const router = express.Router();

const {
  createPost,
  getPosts,
  deletePost,
} = require("../controllers/postController");

const authMiddleware = require("../middleware/authMiddleware");

// Create (protected)
router.post("/", authMiddleware, createPost);

// Get all (public)
router.get("/", getPosts);

// Delete (protected)
router.delete("/:id", authMiddleware, deletePost);

module.exports = router;