const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Place = require("../models/Place");

const router = express.Router();

// Get my favorites
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("favorites");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user.favorites);
  } catch (err) {
    console.error("Could not load favorites:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add a favorite
router.post("/:placeId", auth, async (req, res) => {
  try {
    const placeExists = await Place.exists({ _id: req.params.placeId });
    if (!placeExists) return res.status(404).json({ message: "Place not found" });

    await User.findByIdAndUpdate(req.userId, {
      $addToSet: { favorites: req.params.placeId },
    });
    res.json({ message: "Added to favorites" });
  } catch (err) {
    console.error("Could not add favorite:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Remove a favorite
router.delete("/:placeId", auth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, {
      $pull: { favorites: req.params.placeId },
    });
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    console.error("Could not remove favorite:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;