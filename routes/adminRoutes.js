// server/routes/adminRoutes.js
const express = require("express");
const { getAdminStats } = require("../controllers/adminController");
// const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

router.get("/stats", getAdminStats);
// router.get("/stats", getAllUsers);


module.exports = router;
