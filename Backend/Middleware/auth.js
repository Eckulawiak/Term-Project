const passport = require("passport");
const { Strategy: JwtStrategy, ExtractJwt } = require("passport-jwt");
const Student = require("../Models/Student");
const Professor = require("../Models/Professor");

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

passport.use(
  new JwtStrategy(options, async (payload, done) => {
    try {
      const { id, role } = payload;
      const Model = role === "student" ? Student : Professor;
      const user = await Model.findById(id).select("-password");
      if (!user) return done(null, false);
      return done(null, { ...user.toObject(), role });
    } catch (err) {
      return done(err, false);
    }
  })
);

const requireAuth = passport.authenticate("jwt", { session: false });

module.exports = { requireAuth };
