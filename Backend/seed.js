/**
 * Seed Script — clears and repopulates ALL collections including Feedback.
 *
 * Default password for every user: qufeedback123
 * Run with:  node seed.js
 */

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("./Database/db");
const Student = require("./Models/Student");
const Professor = require("./Models/Professor");
const Course = require("./Models/Course");
const Lesson = require("./Models/Lesson");
const Enrollment = require("./Models/Enrollment");
const Feedback = require("./Models/Feedback");

const DEFAULT_PASSWORD = "qufeedback123";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Inclusive random integer between min and max. */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Pick a random element from an array. */
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Shuffle array in-place (Fisher-Yates). */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const professorData = [
  { quEmail: "sarah.johnson@quinnipiac.edu", firstName: "Sarah",   lastName: "Johnson", department: "Computer Science" },
  { quEmail: "michael.chen@quinnipiac.edu",  firstName: "Michael", lastName: "Chen",    department: "Computer Science" },
];

const studentData = [
  { quEmail: "alex.martin@quinnipiac.edu",   firstName: "Alex",    lastName: "Martin",   major: "Software Engineering" },
  { quEmail: "jordan.smith@quinnipiac.edu",  firstName: "Jordan",  lastName: "Smith",    major: "Computer Science" },
  { quEmail: "taylor.reed@quinnipiac.edu",   firstName: "Taylor",  lastName: "Reed",     major: "Cybersecurity" },
  { quEmail: "chris.lee@quinnipiac.edu",     firstName: "Chris",   lastName: "Lee",      major: "Software Engineering" },
  { quEmail: "morgan.davis@quinnipiac.edu",  firstName: "Morgan",  lastName: "Davis",    major: "Data Science" },
  { quEmail: "riley.kim@quinnipiac.edu",     firstName: "Riley",   lastName: "Kim",      major: "Computer Science" },
  { quEmail: "avery.brown@quinnipiac.edu",   firstName: "Avery",   lastName: "Brown",    major: "Information Technology" },
  { quEmail: "quinn.white@quinnipiac.edu",   firstName: "Quinn",   lastName: "White",    major: "Software Engineering" },
];

const courseTemplates = [
  { profIndex: 0, courseCode: "CS101", courseName: "Introduction to Computer Science",  department: "Computer Science", semester: "Spring 2025", section: "01" },
  { profIndex: 1, courseCode: "CS201", courseName: "Data Structures and Algorithms",    department: "Computer Science", semester: "Spring 2025", section: "01" },
  { profIndex: 0, courseCode: "CS301", courseName: "Software Engineering Principles",   department: "Computer Science", semester: "Spring 2025", section: "01" },
  { profIndex: 1, courseCode: "CS350", courseName: "Database Systems",                  department: "Computer Science", semester: "Spring 2025", section: "02" },
];

// 24 lessons per course: 2 sessions per week over 12 weeks.
// Days ago: Week W session 1 = (13 - W) * 7, session 2 = (13 - W) * 7 - 2.
// Lessons 1-21 (weeks 1-10 + week 11 session 1) are open for feedback.
// Lessons 22-24 (week 11 session 2 + week 12) are too recent — not yet open.
const lessonTemplates = {
  0: [ // CS101 — Introduction to Computer Science
    { week:  1, num:  1, title: "Course Introduction & Syllabus Overview",    daysAgo: 84, available: true  },
    { week:  1, num:  2, title: "What is Computer Science?",                   daysAgo: 82, available: true  },
    { week:  2, num:  3, title: "Binary Numbers & Data Representation",        daysAgo: 77, available: true  },
    { week:  2, num:  4, title: "Number Systems: Hex & Octal",                 daysAgo: 75, available: true  },
    { week:  3, num:  5, title: "Introduction to Programming Concepts",        daysAgo: 70, available: true  },
    { week:  3, num:  6, title: "Variables, Types & Expressions",              daysAgo: 68, available: true  },
    { week:  4, num:  7, title: "Control Flow: If, Else & Switch",             daysAgo: 63, available: true  },
    { week:  4, num:  8, title: "Loops: For, While & Do-While",                daysAgo: 61, available: true  },
    { week:  5, num:  9, title: "Functions & Scope",                           daysAgo: 56, available: true  },
    { week:  5, num: 10, title: "Parameters, Return Values & Overloading",     daysAgo: 54, available: true  },
    { week:  6, num: 11, title: "Arrays & Array Operations",                   daysAgo: 49, available: true  },
    { week:  6, num: 12, title: "Multidimensional Arrays & Strings",           daysAgo: 47, available: true  },
    { week:  7, num: 13, title: "Intro to Object-Oriented Programming",        daysAgo: 42, available: true  },
    { week:  7, num: 14, title: "Classes, Objects & Constructors",             daysAgo: 40, available: true  },
    { week:  8, num: 15, title: "Inheritance & Polymorphism",                  daysAgo: 35, available: true  },
    { week:  8, num: 16, title: "Encapsulation & Abstraction",                 daysAgo: 33, available: true  },
    { week:  9, num: 17, title: "Recursion & Problem Solving",                 daysAgo: 28, available: true  },
    { week:  9, num: 18, title: "Searching & Sorting Basics",                  daysAgo: 26, available: true  },
    { week: 10, num: 19, title: "File I/O & Exception Handling",               daysAgo: 21, available: true  },
    { week: 10, num: 20, title: "Introduction to Algorithm Complexity",        daysAgo: 19, available: true  },
    { week: 11, num: 21, title: "Software Development Basics",                 daysAgo: 14, available: true  },
    { week: 11, num: 22, title: "Testing & Debugging Techniques",              daysAgo: 12, available: false },
    { week: 12, num: 23, title: "Course Review Part 1",                        daysAgo:  7, available: false },
    { week: 12, num: 24, title: "Course Review Part 2 & Final Prep",           daysAgo:  5, available: false },
  ],
  1: [ // CS201 — Data Structures and Algorithms
    { week:  1, num:  1, title: "Review of Programming Fundamentals",          daysAgo: 84, available: true  },
    { week:  1, num:  2, title: "Algorithm Complexity & Big-O Notation",       daysAgo: 82, available: true  },
    { week:  2, num:  3, title: "Arrays & Dynamic Arrays",                     daysAgo: 77, available: true  },
    { week:  2, num:  4, title: "Singly Linked Lists",                         daysAgo: 75, available: true  },
    { week:  3, num:  5, title: "Doubly & Circular Linked Lists",              daysAgo: 70, available: true  },
    { week:  3, num:  6, title: "Stacks: Implementation & Applications",       daysAgo: 68, available: true  },
    { week:  4, num:  7, title: "Queues & Circular Queues",                    daysAgo: 63, available: true  },
    { week:  4, num:  8, title: "Deques & Priority Queues",                    daysAgo: 61, available: true  },
    { week:  5, num:  9, title: "Binary Trees & Traversals",                   daysAgo: 56, available: true  },
    { week:  5, num: 10, title: "Binary Search Trees",                         daysAgo: 54, available: true  },
    { week:  6, num: 11, title: "Balanced Trees & AVL Trees",                  daysAgo: 49, available: true  },
    { week:  6, num: 12, title: "Heaps & Heap Sort",                           daysAgo: 47, available: true  },
    { week:  7, num: 13, title: "Hash Tables & Hashing Functions",             daysAgo: 42, available: true  },
    { week:  7, num: 14, title: "Collision Resolution Strategies",             daysAgo: 40, available: true  },
    { week:  8, num: 15, title: "Graphs: Representations & Terminology",       daysAgo: 35, available: true  },
    { week:  8, num: 16, title: "Breadth-First Search (BFS)",                  daysAgo: 33, available: true  },
    { week:  9, num: 17, title: "Depth-First Search (DFS)",                    daysAgo: 28, available: true  },
    { week:  9, num: 18, title: "Shortest Path: Dijkstra's Algorithm",         daysAgo: 26, available: true  },
    { week: 10, num: 19, title: "Sorting: Merge Sort & Quick Sort",            daysAgo: 21, available: true  },
    { week: 10, num: 20, title: "Sorting: Heap Sort & Counting Sort",          daysAgo: 19, available: true  },
    { week: 11, num: 21, title: "Dynamic Programming Introduction",            daysAgo: 14, available: true  },
    { week: 11, num: 22, title: "Dynamic Programming: Classic Problems",       daysAgo: 12, available: false },
    { week: 12, num: 23, title: "Greedy Algorithms",                           daysAgo:  7, available: false },
    { week: 12, num: 24, title: "Course Review & Final Exam Prep",             daysAgo:  5, available: false },
  ],
  2: [ // CS301 — Software Engineering Principles
    { week:  1, num:  1, title: "Software Development Lifecycle (SDLC)",       daysAgo: 84, available: true  },
    { week:  1, num:  2, title: "Requirements Engineering",                    daysAgo: 82, available: true  },
    { week:  2, num:  3, title: "Agile Methodologies Overview",                daysAgo: 77, available: true  },
    { week:  2, num:  4, title: "Scrum in Practice",                           daysAgo: 75, available: true  },
    { week:  3, num:  5, title: "System Design Fundamentals",                  daysAgo: 70, available: true  },
    { week:  3, num:  6, title: "UML Diagrams & Modeling",                     daysAgo: 68, available: true  },
    { week:  4, num:  7, title: "Software Architecture Patterns",              daysAgo: 63, available: true  },
    { week:  4, num:  8, title: "Design Patterns Introduction",                daysAgo: 61, available: true  },
    { week:  5, num:  9, title: "SOLID Principles",                            daysAgo: 56, available: true  },
    { week:  5, num: 10, title: "Clean Code Practices",                        daysAgo: 54, available: true  },
    { week:  6, num: 11, title: "Version Control with Git",                    daysAgo: 49, available: true  },
    { week:  6, num: 12, title: "Branching Strategies & Git Workflows",        daysAgo: 47, available: true  },
    { week:  7, num: 13, title: "Testing Strategies & QA",                     daysAgo: 42, available: true  },
    { week:  7, num: 14, title: "Unit Testing & Test-Driven Development",      daysAgo: 40, available: true  },
    { week:  8, num: 15, title: "Integration & System Testing",                daysAgo: 35, available: true  },
    { week:  8, num: 16, title: "CI/CD Pipelines & Automation",               daysAgo: 33, available: true  },
    { week:  9, num: 17, title: "DevOps Fundamentals",                         daysAgo: 28, available: true  },
    { week:  9, num: 18, title: "Code Review & Refactoring",                   daysAgo: 26, available: true  },
    { week: 10, num: 19, title: "Technical Debt & Maintenance",                daysAgo: 21, available: true  },
    { week: 10, num: 20, title: "Project Documentation & APIs",                daysAgo: 19, available: true  },
    { week: 11, num: 21, title: "Security in Software Engineering",            daysAgo: 14, available: true  },
    { week: 11, num: 22, title: "Performance & Scalability",                   daysAgo: 12, available: false },
    { week: 12, num: 23, title: "Ethics & Professional Responsibility",        daysAgo:  7, available: false },
    { week: 12, num: 24, title: "Course Review & Capstone Presentations",      daysAgo:  5, available: false },
  ],
  3: [ // CS350 — Database Systems
    { week:  1, num:  1, title: "Relational Database Fundamentals",            daysAgo: 84, available: true  },
    { week:  1, num:  2, title: "Entity-Relationship (ER) Modeling",          daysAgo: 82, available: true  },
    { week:  2, num:  3, title: "SQL: Basic Queries & Filtering",              daysAgo: 77, available: true  },
    { week:  2, num:  4, title: "SQL: Joins & Subqueries",                     daysAgo: 75, available: true  },
    { week:  3, num:  5, title: "Database Normalization: 1NF & 2NF",          daysAgo: 70, available: true  },
    { week:  3, num:  6, title: "Database Normalization: 3NF & BCNF",         daysAgo: 68, available: true  },
    { week:  4, num:  7, title: "Transactions & ACID Properties",              daysAgo: 63, available: true  },
    { week:  4, num:  8, title: "Concurrency Control & Locking",               daysAgo: 61, available: true  },
    { week:  5, num:  9, title: "Indexing Fundamentals",                       daysAgo: 56, available: true  },
    { week:  5, num: 10, title: "Query Optimization & Execution Plans",        daysAgo: 54, available: true  },
    { week:  6, num: 11, title: "Stored Procedures & Triggers",                daysAgo: 49, available: true  },
    { week:  6, num: 12, title: "Views & Materialized Views",                  daysAgo: 47, available: true  },
    { week:  7, num: 13, title: "NoSQL Introduction & Use Cases",              daysAgo: 42, available: true  },
    { week:  7, num: 14, title: "Document Databases: MongoDB",                 daysAgo: 40, available: true  },
    { week:  8, num: 15, title: "Key-Value & Column-Family Stores",            daysAgo: 35, available: true  },
    { week:  8, num: 16, title: "Graph Databases & Use Cases",                 daysAgo: 33, available: true  },
    { week:  9, num: 17, title: "Database Security & Access Control",          daysAgo: 28, available: true  },
    { week:  9, num: 18, title: "Backup, Recovery & High Availability",        daysAgo: 26, available: true  },
    { week: 10, num: 19, title: "Distributed Databases",                       daysAgo: 21, available: true  },
    { week: 10, num: 20, title: "CAP Theorem & Eventual Consistency",          daysAgo: 19, available: true  },
    { week: 11, num: 21, title: "Data Warehousing & OLAP",                     daysAgo: 14, available: true  },
    { week: 11, num: 22, title: "ETL Processes & Data Pipelines",              daysAgo: 12, available: false },
    { week: 12, num: 23, title: "Big Data Fundamentals & Hadoop",              daysAgo:  7, available: false },
    { week: 12, num: 24, title: "Course Review & Final Exam Prep",             daysAgo:  5, available: false },
  ],
};

// studentIndex → courseIndexes enrolled in
const enrollmentMap = {
  0: [0, 1, 2],    // Alex   → CS101, CS201, CS301
  1: [0, 1, 3],    // Jordan → CS101, CS201, CS350
  2: [0, 2, 3],    // Taylor → CS101, CS301, CS350
  3: [0, 1],       // Chris  → CS101, CS201
  4: [0, 3],       // Morgan → CS101, CS350
  5: [0, 1, 2],    // Riley  → CS101, CS201, CS301
  6: [0, 2],       // Avery  → CS101, CS301
  7: [0, 1, 3],    // Quinn  → CS101, CS201, CS350
};

// Rating profiles per course: [min, max] for each dimension.
// Reflects how each course tends to be received by students.
const ratingProfiles = {
  0: { clarity: [7, 10], pacing: [6, 9],  engagement: [7, 10], relevance: [7, 9],  overall: [4, 5] }, // CS101
  1: { clarity: [5, 9],  pacing: [5, 8],  engagement: [6, 9],  relevance: [7, 10], overall: [3, 5] }, // CS201
  2: { clarity: [7, 10], pacing: [7, 10], engagement: [7, 10], relevance: [8, 10], overall: [4, 5] }, // CS301
  3: { clarity: [6, 9],  pacing: [4, 8],  engagement: [6, 9],  relevance: [7, 10], overall: [3, 5] }, // CS350
};

// Pool of realistic student comments. null = no comment (anonymous, left blank).
const COMMENT_POOL = [
  "Loved the examples — they made the concepts click.",
  "Pacing felt a bit fast in the middle section.",
  "The visual aids were really helpful for understanding.",
  "Would love more practice problems next time.",
  "Great explanation of the core concepts.",
  "Some parts were unclear. More worked examples would help.",
  "Very relevant to what we're doing in our projects.",
  "Clear and well-structured lesson overall.",
  "The Q&A at the end was super useful — keep that up.",
  "Could use a bit more time on the harder concepts.",
  "Very engaging — kept my attention the whole time.",
  "Real-world examples made this way more interesting.",
  "A bit hard to follow at times but overall very good.",
  "Best lesson so far! Really clear delivery.",
  "The hands-on portion was great, please do more of that.",
  "Felt slightly rushed toward the end.",
  "Really appreciated the step-by-step breakdown.",
  "I'd like more time for questions during class.",
  "Content was great but slides felt a little dense.",
  "Fantastic lesson — everything connected perfectly.",
  null,  // ~25% of entries intentionally leave no comment
  null,
  null,
  null,
  null,
];

/** Response rate: probability a given enrolled student submits feedback. */
const RESPONSE_RATE = 0.78;

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
  await connectDB();
  console.log("\n🌱  Starting seed...\n");

  // 1. Clear ALL collections including Feedback
  await Promise.all([
    Student.deleteMany({}),
    Professor.deleteMany({}),
    Course.deleteMany({}),
    Lesson.deleteMany({}),
    Enrollment.deleteMany({}),
    Feedback.deleteMany({}),
  ]);
  console.log("✅  Cleared: Students, Professors, Courses, Lessons, Enrollments, Feedback");

  // 2. Hash the default password once
  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  // 3. Insert professors
  const professors = await Professor.insertMany(
    professorData.map((p) => ({ ...p, password: hashedPassword, firstLogin: true }))
  );
  console.log(`✅  Inserted ${professors.length} professors`);

  // 4. Insert students
  const students = await Student.insertMany(
    studentData.map((s) => ({ ...s, password: hashedPassword, firstLogin: true }))
  );
  console.log(`✅  Inserted ${students.length} students`);

  // 5. Insert courses
  const courses = await Course.insertMany(
    courseTemplates.map((c) => ({
      courseCode: c.courseCode,
      courseName: c.courseName,
      department: c.department,
      professorId: professors[c.profIndex]._id,
      semester: c.semester,
      section: c.section,
    }))
  );
  console.log(`✅  Inserted ${courses.length} courses`);

  // 6. Insert lessons — track them by courseId for feedback generation
  const now = new Date();
  const lessonDocs = [];
  const lessonsByCourseIdx = {}; // courseIdx → [lesson docs before _id assignment]

  for (const [courseIdxStr, lessonList] of Object.entries(lessonTemplates)) {
    const courseIdx = Number(courseIdxStr);
    lessonsByCourseIdx[courseIdx] = [];
    for (const l of lessonList) {
      const lessonDate = new Date(now);
      lessonDate.setDate(lessonDate.getDate() - l.daysAgo);
      const doc = {
        courseId: courses[courseIdx]._id,
        weekNumber: l.week,
        lessonNumber: l.num,
        title: l.title,
        date: lessonDate,
        isAvailableForFeedback: l.available,
        _courseIdx: courseIdx, // temporary marker, stripped before insert
      };
      lessonsByCourseIdx[courseIdx].push(doc);
      lessonDocs.push(doc);
    }
  }

  // Strip internal marker before inserting
  const cleanLessonDocs = lessonDocs.map(({ _courseIdx, ...rest }) => rest);
  const lessons = await Lesson.insertMany(cleanLessonDocs);
  console.log(`✅  Inserted ${lessons.length} lessons`);

  // Rebuild courseIdx → lesson mapping with real _id values
  let lessonOffset = 0;
  const insertedLessonsByCourseIdx = {};
  for (const [courseIdxStr, lessonList] of Object.entries(lessonTemplates)) {
    const courseIdx = Number(courseIdxStr);
    insertedLessonsByCourseIdx[courseIdx] = lessons.slice(
      lessonOffset,
      lessonOffset + lessonList.length
    );
    lessonOffset += lessonList.length;
  }

  // 7. Insert enrollments
  const enrollmentDocs = [];
  for (const [studentIdxStr, courseIdxes] of Object.entries(enrollmentMap)) {
    for (const courseIdx of courseIdxes) {
      enrollmentDocs.push({
        studentId: students[Number(studentIdxStr)]._id,
        courseId: courses[courseIdx]._id,
      });
    }
  }
  const enrollments = await Enrollment.insertMany(enrollmentDocs);
  console.log(`✅  Inserted ${enrollments.length} enrollments`);

  // 8. Generate feedback for every available lesson
  //    Only enrolled students can submit, at ~RESPONSE_RATE probability.
  const feedbackDocs = [];

  // Invert enrollmentMap: courseIdx → [studentIdx, ...]
  const courseToStudents = Object.entries(enrollmentMap).reduce(
    (acc, [studentIdxStr, cIdxes]) => {
      for (const ci of cIdxes) {
        acc[ci] = acc[ci] || [];
        acc[ci].push(Number(studentIdxStr));
      }
      return acc;
    },
    {}
  );

  for (const [courseIdxStr, enrolledStudentIdxes] of Object.entries(courseToStudents)) {
    const courseIdx = Number(courseIdxStr);
    const profile = ratingProfiles[courseIdx];
    const courseLessons = insertedLessonsByCourseIdx[courseIdx];

    for (const lesson of courseLessons) {
      if (!lesson.isAvailableForFeedback) continue;

      // Shuffle enrolled students and pick a subset based on response rate
      const shuffled = shuffle([...enrolledStudentIdxes]);
      const respondentCount = Math.max(1, Math.round(shuffled.length * RESPONSE_RATE));
      const respondents = shuffled.slice(0, respondentCount);

      for (const studentIdx of respondents) {
        feedbackDocs.push({
          lessonId: lesson._id,
          courseId: courses[courseIdx]._id,
          studentId: students[studentIdx]._id,
          clarityRating:    randInt(...profile.clarity),
          pacingRating:     randInt(...profile.pacing),
          engagementRating: randInt(...profile.engagement),
          relevanceRating:  randInt(...profile.relevance),
          overallRating:    randInt(...profile.overall),
          suggestions:      pick(COMMENT_POOL) ?? "",
        });
      }
    }
  }

  const feedbackEntries = await Feedback.insertMany(feedbackDocs);
  console.log(`✅  Inserted ${feedbackEntries.length} feedback entries`);

  // 9. Print summary
  console.log("\n─────────────────────────────────────────────────────────────");
  console.log(`  Default password for all accounts: ${DEFAULT_PASSWORD}`);
  console.log("─────────────────────────────────────────────────────────────");

  console.log("\n  PROFESSORS");
  professors.forEach((p) =>
    console.log(`    ${p.quEmail}  (${p.firstName} ${p.lastName})`)
  );

  console.log("\n  STUDENTS");
  students.forEach((s) =>
    console.log(`    ${s.quEmail}  (${s.firstName} ${s.lastName}, ${s.major})`)
  );

  console.log("\n  COURSES  (available lessons / total lessons — feedback entries)");
  for (const [courseIdxStr, courseLessons] of Object.entries(insertedLessonsByCourseIdx)) {
    const courseIdx = Number(courseIdxStr);
    const c = courses[courseIdx];
    const prof = professors[courseTemplates[courseIdx].profIndex];
    const availableCount = courseLessons.filter((l) => l.isAvailableForFeedback).length;
    const fbCount = feedbackDocs.filter((f) => f.courseId.equals(c._id)).length;
    console.log(
      `    ${c.courseCode} — ${c.courseName}  [Prof. ${prof.lastName}]` +
      `  |  ${availableCount}/${courseLessons.length} lessons open  |  ${fbCount} feedback entries`
    );
  }

  console.log("\n─────────────────────────────────────────────────────────────\n");
  console.log("🎉  Seed complete!\n");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err.message);
  process.exit(1);
});
