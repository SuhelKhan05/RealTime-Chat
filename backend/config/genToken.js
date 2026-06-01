const jwt = require("jsonwebtoken");
module.exports.genToken = async (userId) => {
  try {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    return token;
  } catch (error) {
    console.log("genToken",error.message);
  }
};
