const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    imageUrl: { type: String, trim: true }, // Image URL (optional)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", announcementSchema);