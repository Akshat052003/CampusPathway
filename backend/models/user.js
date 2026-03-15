const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  password: { type: String },
  role: { type: String, enum: ["student", "admin"], required: true },

  // Student specific
  enrollment: { type: String },
  branch: { type: String },
  year: { type: String },
  course: { type: String },          // ADD this
  admissionYear: { type: String },   // ADD this
  passingOutYear: { type: String },
  profilePhoto: { type: String }, // ✅ Student photo

  // Admin specific
  clubName: { type: String },
  clubLogo: { type: String },     // ✅ New: Admin club logo

  // OTP fields
  otp: { type: String },
  otpExpiry: { type: Date },
});

module.exports = mongoose.model("User", userSchema);
