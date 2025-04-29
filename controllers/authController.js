const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// const JWT_SECRET = "process.env.JWT_SECRET"; // replace with env variable later

// Register User or Admin
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "Email already exists" });

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await user.save();

    res.status(201).json({ msg: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Registration failed", error: error.message });
  }
};

// Login User or Admin
exports.login = async (req, res) => {
  const { email, password } = req.body;
  

  try {
    // find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    // match password
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });
    

    // generate token
    const JWT_SECRET = process.env.JWT_SECRET;
    const token = jwt.sign({ id: user._id, role: user.role ,name: user.name}, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: "Login failed", error: error.message });
  }
  // res.status(400).json({ msg: "Login Successfull" });
};
