# University Course Feedback Platform

A full-stack web application for managing university courses, lessons, and student feedback. Features role-based access for students and professors, JWT authentication, course enrollment management, and structured lesson feedback with summary analytics.

## Features

- **Course Management** — Create, browse, and manage university courses with department and semester tracking
- **Lesson Tracking** — Structured lesson content within courses with ordered progression
- **Student Feedback** — Submit and view feedback on individual lessons with summary aggregation
- **Enrollment System** — Students enroll in courses with unique constraint enforcement
- **Professor Dashboard** — View enrolled students, manage courses, and review feedback summaries
- **Authentication** — JWT-based auth with Passport.js, bcrypt password hashing, and account lockout protection
- **Input Validation** — Zod schema validation on both frontend and backend
- **Security** — Helmet HTTP headers, CORS configuration, first-login password change enforcement

## Tech Stack

**Backend**
- Node.js / Express 5
- MongoDB / Mongoose 9
- Passport.js + JWT authentication
- bcryptjs (password hashing)
- Zod (schema validation)
- Helmet (security headers)

**Frontend**
- React 19 / TypeScript
- Vite 7
- React Router 7
- Axios (HTTP client)
- FontAwesome icons
- Zod (client-side validation)

## Architecture

```
├── Backend/
│   ├── Server.js              # Express server with 5 route groups
│   ├── Models/                # 6 Mongoose models
│   │   ├── Course.js          # Course (code, name, department, semester)
│   │   ├── Student.js         # Student (auth, lockout, major)
│   │   ├── Professor.js       # Professor profile
│   │   ├── Enrollment.js      # Student ↔ Course (unique index)
│   │   ├── Lesson.js          # Lesson content within courses
│   │   └── Feedback.js        # Lesson feedback submissions
│   ├── Routers/               # RESTful route definitions
│   ├── Middleware/             # Passport JWT strategy
│   └── Database/              # MongoDB connection
├── Frontend/
│   ├── src/
│   │   ├── pages/             # Course list, course detail pages
│   │   ├── components/        # CourseCard, LessonCard, ProgressBar
│   │   ├── AuthContext.tsx     # Auth state management
│   │   ├── ProfessorDashboardPage.tsx
│   │   ├── FeedbackFormPage.tsx
│   │   └── api/client.ts      # Axios API client
│   └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB instance (local or Atlas)

### Installation

```bash
# Backend
cd Backend
npm install
cp .env.example .env   # Add MongoDB URI, JWT secret
npm run dev

# Frontend
cd Frontend
npm install
npm run dev
```

### Environment Variables

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
```

## API Endpoints

| Route | Description |
|-------|-------------|
| `POST /users/register` | Student/professor registration |
| `POST /users/login` | JWT authentication |
| `GET /courses` | List all courses |
| `POST /courses` | Create a course (professor) |
| `GET /courses/:id/lessons` | Get lessons for a course |
| `POST /lessons` | Add a lesson to a course |
| `POST /lessons/:id/feedback` | Submit lesson feedback |
| `GET /feedback-summary` | Aggregated feedback analytics |
| `GET /users/:id/enrollments` | Student enrollment list |
| `POST /courses/:id/enrollments` | Enroll in a course |

## License

MIT
