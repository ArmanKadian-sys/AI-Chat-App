const express = require("express");
const geminiRouter = express.Router();
const geminiController=require("../controllers/geminiController");
const authMiddleware=require("../middlewares/authMiddlewares")

geminiRouter.post("/postGemini",authMiddleware.isLoggedIn, geminiController.postGemini);
geminiRouter.put("/putGemini/:id", authMiddleware.isLoggedIn, geminiController.putGemini);
geminiRouter.get("/getGemini", authMiddleware.isLoggedIn, geminiController.getGemini);
geminiRouter.delete("/deleteGemini/:id", authMiddleware.isLoggedIn, geminiController.deleteGemini);


module.exports =  geminiRouter ;