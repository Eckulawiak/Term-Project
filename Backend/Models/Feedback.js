const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema(
  {
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    clarityRating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    pacingRating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    engagementRating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    relevanceRating: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },
    overallRating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    suggestions: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Feedback", FeedbackSchema);
