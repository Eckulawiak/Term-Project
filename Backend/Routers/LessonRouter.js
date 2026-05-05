const express = require("express");
const router = express.Router();

const Lesson = require("../Models/Lesson");
const { requireAuth } = require("../Middleware/auth");

// GET /lessons
router.get("/lessons", requireAuth, async (req, res) => {
  try {
    const lessons = await Lesson.find();
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /lessons/:id
router.get("/lessons/:id", requireAuth, async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) return res.status(404).json({ error: "Lesson not found." });
    res.json(lesson);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /courses/:courseId/lessons
router.get("/courses/:courseId/lessons", requireAuth, async (req, res) => {
  try {
    const lessons = await Lesson.find({ courseId: req.params.courseId }).sort({
      weekNumber: 1,
      lessonNumber: 1,
      date: 1,
    });
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /lessons/:id
router.put("/lessons/:id", requireAuth, async (req, res) => {
  try {
    const updated = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Lesson not found." });
    res.json({ message: "Lesson updated successfully.", lesson: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
