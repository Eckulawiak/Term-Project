const Student = require("../Models/Student");
const Professor = require("../Models/Professor");

async function findUserById(id) {
  let user = await Student.findById(id);
  if (user) return { user, role: "student" };

  user = await Professor.findById(id);
  if (user) return { user, role: "professor" };

  return null;
}

async function findUserByEmail(quEmail) {
  const normalizedEmail = String(quEmail).trim().toLowerCase();

  let user = await Student.findOne({ quEmail: normalizedEmail });
  if (user) return { user, role: "student" };

  user = await Professor.findOne({ quEmail: normalizedEmail });
  if (user) return { user, role: "professor" };

  return null;
}

module.exports = { findUserById, findUserByEmail };
