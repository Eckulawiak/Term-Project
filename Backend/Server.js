require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const passport = require("passport");
const connectDB = require("./Database/db");

require("./Middleware/auth"); // register passport JWT strategy

const userRoutes = require("./Routers/UserRouter");
const courseRoutes = require("./Routers/CourseRouter");
const lessonRoutes = require("./Routers/LessonRouter");
const feedbackRoutes = require("./Routers/FeedbackRouter");
const enrollmentRoutes = require("./Routers/EnrollmentRouter");

const app = express();

app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(passport.initialize());

app.use("/users", userRoutes);
app.use("/courses", courseRoutes);
app.use("/lessons", lessonRoutes);
app.use("/feedback", feedbackRoutes);
app.use("/", lessonRoutes);    // /courses/:courseId/lessons
app.use("/", feedbackRoutes);  // /lessons/:lessonId/feedback and /feedback-summary
app.use("/", enrollmentRoutes); // /users/:id/enrollments, /courses/:id/enrollments

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();

module.exports = app;
