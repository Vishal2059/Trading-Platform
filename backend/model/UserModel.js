const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
    lowercase: true,   // 🔹 consistency
    trim: true,
  },
  username: {
    type: String,
    required: [true, "Your username is required"],
    trim: true,
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },

  // ✅ Signup bonus balance
  cashBalance: {
    type: Number,
    default: 10000, // हर नए user को signup पर bonus मिलेगा
  },

  // ✅ Margins used (for margin trading)
  marginsUsed: {
    type: Number,
    default: 0,
  },

  // ✅ Holdings array (stocks user ने buy किए हैं)
  holdings: [
    {
      name: { type: String }, // stock symbol
      qty: { type: Number, default: 0 },
      avg: { type: Number, default: 0 },   // average cost
      price: { type: Number, default: 0 }, // latest price
      prevClose: { type: Number, default: 0 }, // previous close (for day change)
    },
  ],
});

// 🔹 Hash password only once before saving
userSchema.pre("save", async function (next) {
  try {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12); // 12 salt rounds
    next();
  } catch (err) {
    next(err);
  }
});

// 🔹 Instance method for comparing password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);