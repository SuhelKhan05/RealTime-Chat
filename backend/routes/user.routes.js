const express = require("express");
const isAuth = require("../middelware/isAuth");
const {getCurrentUser,editProfile,getOtherUsers, search} = require("../controllers/user.controllers");
const upload = require("../middelware/multer");

const userRouter = express.Router();

userRouter.get("/currentuser",isAuth,getCurrentUser);
userRouter.put("/profile",isAuth,upload.single("image"),editProfile);
userRouter.get("/otheruser",isAuth,getOtherUsers);
userRouter.get("/search",isAuth,search);


module.exports = userRouter;



