const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const router = express.Router();

const Student = require("../Models/Student");
const Professor = require("../Models/Professor");
const { findUserById, findUserByEmail } = require("../Utils/UserHelpers");
const { requireAuth } = require("../Middleware/auth");

const loginSchema = z.object({
  quEmail: z.string().email(),
  password: z.string().min(1),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[a-z]/, "Must contain a lowercase letter")
    .regex(/\d/, "Must contain a number")
    .regex(/[^A-Za-z0-9]/, "Must contain a special character"),
});

// POST /users/login — public
router.post("/login", async (req, res) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request data." });
    }

    const { quEmail, password } = parsed.data;
    const result = await findUserByEmail(quEmail);

    if (!result) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const { user, role } = result;

    // Support bcrypt hashes and legacy plaintext — auto-migrate on login
    let matched = false;
    if (user.password.startsWith("$2")) {
      matched = await bcrypt.compare(password, user.password);
    } else {
      matched = password === user.password;
      if (matched) {
        const hashed = await bcrypt.hash(password, 12);
        const Model = role === "student" ? Student : Professor;
        await Model.findByIdAndUpdate(user._id, { password: hashed });
      }
    }

    if (!matched) {
      return res.status(401).json({ error: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user._id, role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    const safeUser = {
      _id: user._id,
      quEmail: user.quEmail,
      firstName: user.firstName,
      lastName: user.lastName,
      firstLogin: user.firstLogin,
      ...(role === "student" ? { major: user.major } : { department: user.department }),
    };

    res.json({ message: "Login successful.", token, role, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /users/:id — protected
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const result = await findUserById(req.params.id);
    if (!result) return res.status(404).json({ error: "User not found." });
    const { password: _pw, ...safeUser } = result.user.toObject();
    res.json({ role: result.role, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /users/changePassword/:id — protected (must be before /:id)
router.put("/changePassword/:id", requireAuth, async (req, res) => {
  try {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: "Password does not meet requirements.", details: parsed.error.flatten() });
    }

    const existing = await findUserById(req.params.id);
    if (!existing) return res.status(404).json({ error: "User not found." });

    const { currentPassword, password } = parsed.data;
    const { user, role } = existing;

    let matched = false;
    if (user.password.startsWith("$2")) {
      matched = await bcrypt.compare(currentPassword, user.password);
    } else {
      matched = currentPassword === user.password;
    }

    if (!matched) {
      return res.status(401).json({ error: "Current password is incorrect." });
    }

    const hashed = await bcrypt.hash(password, 12);
    const Model = role === "student" ? Student : Professor;
    const updated = await Model.findByIdAndUpdate(
      req.params.id,
      { password: hashed, firstLogin: false },
      { new: true }
    ).select("-password");

    res.json({ message: "Password updated successfully.", role, user: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /users/:id — protected
router.put("/:id", requireAuth, async (req, res) => {
  try {
    const existing = await findUserById(req.params.id);
    if (!existing) return res.status(404).json({ error: "User not found." });

    // Disallow password changes through this route
    const { password: _pw, ...allowedFields } = req.body;
    const Model = existing.role === "student" ? Student : Professor;
    const updated = await Model.findByIdAndUpdate(req.params.id, allowedFields, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json({ message: "User updated successfully.", role: existing.role, user: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /users/logout — protected
router.post("/logout", requireAuth, (req, res) => {
  res.json({ message: "Logout successful." });
});

module.exports = router;
