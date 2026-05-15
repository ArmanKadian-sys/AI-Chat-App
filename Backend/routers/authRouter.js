const express=require("express");

const authController=require("../controllers/authController.js");
const validations  = require("../utils/validators.js");

const authRouter=express.Router();

authRouter.post("/register", validations, authController.register);
authRouter.post("/login", authController.login);


module.exports=authRouter;