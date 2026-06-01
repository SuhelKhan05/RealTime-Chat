const { genToken } = require("../config/genToken");
const User = require("../models/user");
const cookie = require("cookie");
const bcrypt = require("bcrypt");

module.exports.signUp = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const existUsername = await User.findOne({ userName });
    if (existUsername) {
      return res
        .status(400)
        .json({ message: "User already exist try with other Username  " });
    }
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res
        .status(400)
        .json({ message: "User already exist try with other Email  " });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be greater than 6 characters " });
    }
    const hashedPassword = await bcrypt.hashSync(password, 10);

    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });
    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7 * 1000,
      sameSite: "Strict",
      secure: false,
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(201).json({ message: `signup error  ${error.message}` });
    console.log(error.message);
  }
};

module.exports.signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return res.status(400).json({ message: " Wrong password !" });
    }

    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7 * 1000,
      sameSite: "Strict",
      secure: false,
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(200).json({ message: `signin error${error.message}` });
    console.log(error.message);
  }
};

module.exports.logOut = async (req, res) => {
  try {
   res.clearCookie("token", {
  httpOnly: true,
  sameSite: "Strict",
  secure: false,
});
    res.status(200).json({ message: "logout successfully" });
  } catch (error) {
    res.status(200).json({ message: `logout error${error.message}` });
    console.log(error.message);
  }
};
