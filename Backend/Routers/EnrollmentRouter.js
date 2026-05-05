const express = require("express");
const router = express.Router();

const Enrollment = require("../Models/Enrollment");
const { requireAuth } = require("../Middleware/auth");

// GET /enrollments
router.get("/enrollments", requireAuth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /users/:id/enrollments — returns enrollments with populated course + professor
router.get("/users/:id/enrollments", requireAuth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: req.params.id }).populate({
      path: "courseId",
      populate: { path: "professorId", select: "firstName lastName" },
    });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /courses/:id/enrollments
router.get("/courses/:id/enrollments", requireAuth, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ courseId: req.params.id });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
