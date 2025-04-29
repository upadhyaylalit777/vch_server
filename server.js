require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = 5000;
const MONGO_URI = "mongodb://127.0.0.1:27017/volunteer-coordination-db"; // or your Atlas URI

const reviewRoutes = require('./routes/reviewRoutes');
const eventRoutes = require("./routes/eventRoutes");
const adminRoutes = require("./routes/adminRoutes");




// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/auth", authRoutes);

app.use("/api/events", eventRoutes);

app.use("/api/reviews", reviewRoutes);

app.use("/api/admin", adminRoutes);


// DB Connection & Server Start
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
})
.catch((err) => console.error("DB connection error:", err));

console.log("JWT Secret from .env:", process.env.JWT_SECRET);

