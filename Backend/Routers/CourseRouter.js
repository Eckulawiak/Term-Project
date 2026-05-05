const express = require("express");
const router = express.Router();

const Course = require("../Models/Course");
const Lesson = require("../Models/Lesson");
const Enrollment = require("../Models/Enrollment");
const Feedback = require("../Models/Feedback");
const { requireAuth } = require("../Middleware/auth");

// GET /courses/professors/:professorId — professor's courses with stats (must be before /:id)
router.get("/professors/:professorId", requireAuth, async (req, res) => {
  try {
    const courses = await Course.find({ professorId: req.params.professorId });
    const courseIds = courses.map((c) => c._id);

    const [enrollmentCounts, lessonCounts, feedbackStats] = await Promise.all([
      Enrollment.aggregate([
        { $match: { courseId: { $in: courseIds } } },
        { $group: { _id: "$courseId", count: { $sum: 1 } } },
      ]),
      Lesson.aggregate([
        { $match: { courseId: { $in: courseIds } } },
        { $group: { _id: "$courseId", count: { $sum: 1 } } },
      ]),
      Feedback.aggregate([
        { $match: { courseId: { $in: courseIds } } },
        {
          $group: {
            _id: "$courseId",
            count: { $sum: 1 },
            avgOverallRating: { $avg: "$overallRating" },
            avgClarityRating: { $avg: "$clarityRating" },
            avgPacingRating: { $avg: "$pacingRating" },
            avgEngagementRating: { $avg: "$engagementRating" },
          },
        },
      ]),
    ]);

    const result = courses.map((course) => {
      const enroll = enrollmentCounts.find((e) => e._id.equals(course._id));
      const lesson = lessonCounts.find((l) => l._id.equals(course._id));
      const feedback = feedbackStats.find((f) => f._id.equals(course._id));
      return {
        ...course.toObject(),
        enrollmentCount: enroll?.count ?? 0,
        lessonCount: lesson?.count ?? 0,
        feedbackCount: feedback?.count ?? 0,
        avgOverallRating: feedback?.avgOverallRating
          ? Number(feedback.avgOverallRating.toFixed(1))
          : 0,
        avgClarityRating: feedback?.avgClarityRating
          ? Number(feedback.avgClarityRating.toFixed(1))
          : 0,
        avgPacingRating: feedback?.avgPacingRating
          ? Number(feedback.avgPacingRating.toFixed(1))
          : 0,
        avgEngagementRating: feedback?.avgEngagementRating
          ? Number(feedback.avgEngagementRating.toFixed(1))
          : 0,
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /courses
router.get("/", requireAuth, async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /courses/:id
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      "professorId",
      "firstName lastName"
    );
    if (!course) return res.status(404).json({ error: "Course not found." });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /courses/:id
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Course not found." });
    res.json({ message: "Course updated successfully.", course: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
