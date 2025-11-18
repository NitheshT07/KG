const express = require("express");
const router = express.Router();
const {
  createAnnouncement,
  getAnnouncements,
  updateAnnouncement,
  deleteAnnouncement
} = require("../controllers/announcementController");

// POST → create
router.post("/add", createAnnouncement);

// GET → get all
router.get("/all", getAnnouncements);

// PUT → update
router.put("/update/:id", updateAnnouncement);

// DELETE → delete
router.delete("/delete/:id", deleteAnnouncement);

module.exports = router;