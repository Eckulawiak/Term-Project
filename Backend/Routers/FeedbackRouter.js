const express = require("express");
const mongoose = require("mongoose");
const { z } = require("zod");
const router = express.Router();

const Feedback = require("../Models/Feedback");
const { requireAuth } = require("../Middleware/auth");

const feedbackSchema = z.object({
  lessonId: z.string().min(1),
  courseId: z.string().min(1),
  studentId: z.string().min(1),
  clarityRating: z.number().int().min(1).max(10),
  pacingRating: z.number().int().min(1).max(10),
  engagementRating: z.number().int().min(1).max(10),
  relevanceRating: z.number().int().min(1).max(10),
  overallRating: z.number().int().min(1).max(5),
  suggestions: z.string().optional().default(""),
});

// POST /feedback
router.post("/feedback", requireAuth, async (req, res) => {
  try {
    const parsed = feedbackSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid feedback data.", details: parsed.error.flatten() });
    }
    const created = await Feedback.create(parsed.data);
    res.status(201).json({ message: "Feedback created successfully.", feedback: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /feedback/:id
router.get("/feedback/:id", requireAuth, async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) return res.status(404).json({ error: "Feedback not found." });
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /lessons/:lessonId/feedback — populate student name
router.get("/lessons/:lessonId/feedback", requireAuth, async (req, res) => {
  try {
    const feedbackEntries = await Feedback.find({
      lessonId: req.params.lessonId,
    }).populate("studentId", "firstName lastName");
    res.json(feedbackEntries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /lessons/:lessonId/feedback-summary
router.get("/lessons/:lessonId/feedback-summary", requireAuth, async (req, res) => {
  try {
    const lessonId = new mongoose.Types.ObjectId(req.params.lessonId);

    const summary = await Feedback.aggregate([
      { $match: { lessonId } },
      {
        $group: {
          _id: "$lessonId",
          count: { $sum: 1 },
          avgClarityRating: { $avg: "$clarityRating" },
          avgPacingRating: { $avg: "$pacingRating" },
          avgEngagementRating: { $avg: "$engagementRating" },
          avgRelevanceRating: { $avg: "$relevanceRating" },
          avgOverallRating: { $avg: "$overallRating" },
        },
      },
    ]);

    if (summary[0]) {
      const s = summary[0];
      res.json({
        _id: s._id,
        count: s.count,
        avgClarityRating: Number(s.avgClarityRating.toFixed(1)),
        avgPacingRating: Number(s.avgPacingRating.toFixed(1)),
        avgEngagementRating: Number(s.avgEngagementRating.toFixed(1)),
        avgRelevanceRating: Number(s.avgRelevanceRating.toFixed(1)),
        avgOverallRating: Number(s.avgOverallRating.toFixed(1)),
      });
    } else {
      res.json({
        _id: req.params.lessonId,
        count: 0,
        avgClarityRating: 0,
        avgPacingRating: 0,
        avgEngagementRating: 0,
        avgRelevanceRating: 0,
        avgOverallRating: 0,
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /feedback/:id
router.put("/feedback/:id", requireAuth, async (req, res) => {
  try {
    const updated = await Feedback.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Feedback not found." });
    res.json({ message: "Feedback updated successfully.", feedback: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /feedback/:id
router.delete("/feedback/:id", requireAuth, async (req, res) => {
  try {
    const deleted = await Feedback.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Feedback not found." });
    res.json({ message: "Feedback deleted successfully.", feedback: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
