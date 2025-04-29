// routes/reviewRoutes.js
const express = require("express");
const router = express.Router();
const { createReview, getAllReviews } = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");

// Route to create a review (protected)
router.post("/", authMiddleware, createReview);

// Route to get all reviews (public)
router.get("/", getAllReviews);

module.exports = router;
