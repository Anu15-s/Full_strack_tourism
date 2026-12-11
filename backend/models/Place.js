const mongoose = require("mongoose");

// This schema describes one tourism place in the database.
const placeSchema = new mongoose.Schema(
  {
    // These fields store the place information used by the website.
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Temple", "Food", "Park", "Shopping"],
      required: true,
    },
    description: { type: String, required: true },
    image: { type: String, required: true },
    timings: { type: String },
    mapLink: { type: String },
    gallery: [{ type: String }],
  },
  { timestamps: true }
);

// This makes the Place model available to routes and seed files.
module.exports = mongoose.model("Place", placeSchema);