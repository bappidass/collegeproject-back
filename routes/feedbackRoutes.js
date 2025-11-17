const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

router.post("/add", async (req, res) => {
  try {
    const newFeedback = new Feedback(req.body);
    const saved = await newFeedback.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: "Failed to save feedback" });
  }
});

router.get("/list", async (req, res) => {
  try {
    const all = await Feedback.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch feedback" });
  }
});

module.exports = router;
