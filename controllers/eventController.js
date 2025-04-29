const Event = require("../models/Event");


// const getAllEvents = async (req, res) => {
//     try {
//       const events = await Event.find(); // Assuming you're using MongoDB
//       res.json(events);
//     } catch (err) {
//       res.status(500).json({ message: "Failed to fetch events." });
//     }
//   };

// Create Event
exports.createEvent = async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(500).json({ message: "Error creating event", error: err.message });
  }
};

// Get All Events
exports.getAllEvents = async (req, res) => {
    try {
      const events = await Event.find();
      res.json(events);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch events", error: err.message });
    }
  };

// Update Event
exports.updateEvent = async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedEvent);
  } catch (err) {
    res.status(500).json({ message: "Error updating event", error: err.message });
  }
};

// Delete Event
exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting event", error: err.message });
  }
};
