const express= require("express");
const { getMessages, sendMessage, clearChat } = require("../controllers/message.controllers");
const isAuth = require("../middelware/isAuth");
const upload = require("../middelware/multer");


const messageRouter = express.Router();

messageRouter.post("/send/:receiver",isAuth,upload.single("image") ,sendMessage);
messageRouter.get("/getmessage/:receiver", isAuth, getMessages);
messageRouter.delete("/clearChat/:receiver",isAuth,clearChat);


module.exports= messageRouter;