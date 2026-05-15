const ENV=process.env.NODE_ENV || 'production';
require("dotenv").config({
  path:`.env.${ENV}`
});

//Installed modules 
const bodyParser = require("body-parser");
const express = require("express");
const cors=require("cors");
const mongoose = require("mongoose");
//Created modules
const geminiRouter=require("./routers/geminiRouter");
const authRouter=require("./routers/authRouter");


//const creation
const app = express();
const murl =process.env.MONGO_URI;
const PORT=process.env.PORT || 3000;


//middlewares 
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/api", geminiRouter);
app.use("/auth",authRouter)



//server starting code
mongoose.connect(murl).then(() => {
  app.listen(PORT, () => {
    console.log("server started");
  });
});
