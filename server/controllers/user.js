const User = require("../modules/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

//New user registration
const createUser = async (req, res) => {
  const image = req.file
    ? `/service/uploads/${req.file.filename}`
    : undefined;

  //   // Extract data from request body
  const { fullname, username, email, phone, password } = req.body;
  // Create a new user instance
  const newUser = new User({
    fullname,
    username,
    email,
    phone,
    password,
    image,
  });
  try {
    const savedUser = await User.create(newUser);
    res.status(201).json({
      msg: "User registered successfully",
      user: {
        id: savedUser.id,
        fullname: savedUser.fullname,
        username: savedUser.username,
        email: savedUser.email,
      },
    });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ msg: "That username or email is already registered." });
    }
    res.status(500).json({ msg: "Internal Server Error" });
  }
};

//user login logic
const userLogin = async (req, res) => {
  const { username, password } = req.body;
  if (!process.env.MY_SECRET) {
    return res
      .status(500)
      .json({ msg: "Login is not configured on the server." });
  }

  try {
    const user = await User.findOne({
      $or: [{ username }, { email: username }],
    });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ userID: user._id }, process.env.MY_SECRET, {
      expiresIn: "1h",
    });
    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      maxAge: 3600000,
      httpOnly: true,
      sameSite: isProduction ? "none" : "lax",
      secure: isProduction,
    });

    return res.status(200).json({
      msg: "Logged in successfully.",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        admin: user.admin,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Unable to sign in right now." });
  }
};

module.exports = { createUser, userLogin };
