const express = require("express");
const Place = require("../models/Place");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;
    if (search) filter.name = { $regex: search, $options: "i" };

    const places = await Place.find(filter).sort({ name: 1 });
    res.json(places);
  } catch (err) {
    console.error("Could not load places:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    res.json(place);
  } catch (err) {
    console.error("Could not load place:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;