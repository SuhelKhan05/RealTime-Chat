const User = require("../models/user");
const uploadCloudinary = require("../config/cloudinary");

module.exports.getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "User Not Found !!" });
      zzz;
    }
    return res.status(200).json(user);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Current User  error ${error.message}` });
  }
};

module.exports.editProfile = async (req, res) => {
  try {
    const { name } = req.body;
    let image;
    if (req.file) {
      image = await uploadCloudinary(req.file.path);
    }

    let user = await User.findByIdAndUpdate(
      req.userId,
      { name, image },
      { returnDocument: "after" },
    );
    if (!user) {
      return res.status(400).json({ message: "User is not Found!!" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json(`Profile Error ${error.message}`);
  }
};
module.exports.getOtherUsers = async (req, res) => {
  try {
    let user = await User.find({
      _id: { $ne: req.userId },
    }).select("-password");
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json(`otherusers  ${error.message}`);
  }
};

module.exports.search = async (req, res) => {
  try {
    let { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "query is required" });
    }
    let users = await User.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { userName: { $regex: query, $options: "i" } },
      ],
    });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(400).json({ message: "search users error" });
  }
};
