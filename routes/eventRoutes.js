const express = require("express");
const router = express.Router();
const Event = require('../models/Event');

const {
  createEvent,
  getAllEvents,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

router.post("/", createEvent);
router.get("/", getAllEvents);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

module.exports = router;
