const User = require("../model/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ✅ Login Controller
module.exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Incorrect email or password" });
    }

    // ✅ Compare password (schema ने save के समय hash किया है)
    const auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.status(401).json({ success: false, message: "Incorrect email or password" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.SESSION_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 3600000,
    });

    // ✅ Safe equity calculation
    const currentValue = (user.holdings || []).reduce((sum, h) => sum + h.price * h.qty, 0);
    const equity = currentValue + (user.cashBalance || 0) - (user.marginsUsed || 0);

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      username: user.username,
      cashBalance: user.cashBalance || 0,
      marginsUsed: user.marginsUsed || 0,
      equity,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Signup Controller (with signup bonus)
module.exports.Signup = async (req, res) => {
  try {
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    // ❌ bcrypt.hash मत करो, schema का pre("save") hook खुद hash करेगा
    const user = new User({
      email,
      password,        // plain password दो, schema खुद hash करेगा
      username,
      createdAt: new Date(),
      cashBalance: 10000,   // ✅ Signup bonus
      marginsUsed: 0,
      holdings: []          // ✅ ensure holdings array exists
    });
    await user.save();

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.SESSION_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 3600000,
    });

    // ✅ Equity for new user
    const equity = (user.cashBalance || 0) - (user.marginsUsed || 0);

    res.status(201).json({
      success: true,
      message: "User signed up successfully",
      username: user.username,
      cashBalance: user.cashBalance || 0,
      marginsUsed: user.marginsUsed || 0,
      equity,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Me Controller (return equity info too)
module.exports.Me = async (req, res) => {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ success: false, message: "No token" });

  jwt.verify(token, process.env.SESSION_SECRET, async (err, decoded) => {
    if (err) return res.status(403).json({ success: false, message: "Invalid token" });

    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // ✅ Safe equity calculation
    const currentValue = (user.holdings || []).reduce((sum, h) => sum + h.price * h.qty, 0);
    const equity = currentValue + (user.cashBalance || 0) - (user.marginsUsed || 0);

    res.json({
      success: true,
      username: user.username,
      cashBalance: user.cashBalance || 0,
      marginsUsed: user.marginsUsed || 0,
      equity,
    });
  });
};

// ✅ Logout Controller
module.exports.Logout = (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out successfully" });
};