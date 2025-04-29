// controllers/reviewController.js
const Review = require("../models/Review");

exports.createReview = async (req, res) => {
    const { reviewText, name } = req.body;
  
    console.log("Incoming reviewText:", reviewText);
    console.log("Incoming name:", name);
  
    try {
      const newReview = new Review({
        name,
        reviewText,
      });
  
      await newReview.save();
      res.status(201).json({ msg: "Review submitted!" });
    } catch (error) {
      console.error("Error saving review:", error); // <- Add this
      res.status(500).json({ msg: "Something went wrong", error: error.message });
    }
  };
  

exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ msg: "Failed to fetch reviews", error: error.message });
  }
};
