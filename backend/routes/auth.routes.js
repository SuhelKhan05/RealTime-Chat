const express= require("express");
const {signUp, signIn, logOut}= require("../controllers/auth.controllers");

const authrouter= express.Router();

authrouter.post("/signup",signUp);
authrouter.post("/login",signIn);
authrouter.get("/logout",logOut);


module.exports=authrouter;