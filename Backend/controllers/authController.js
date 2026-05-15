const User = require("../models/User");
const {validationResult} = require("express-validator");
const bycrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports.register=async(req, res, next)=>{
 const errors = validationResult(req);

      const myerrors=errors.array().map((err) => err.msg)

      if (!errors.isEmpty()) {
        return res.status(422).json({
          message: myerrors
        });
      }

    const hashedPassword= await bycrypt.hash(req.body.password, 12);

     const {name, email}=req.body;

     const user= new User({
      name,
      email, 
      password: hashedPassword
     })

     const result=await user.save();

     res.status(201).json({result});
  

}

module.exports.login=async(req, res, next)=>{
const {email, password}=req.body;

const user=await User.findOne({email});
  
  if(!user){
    res.status(422).json({message: "Email incorrect"})
    return;
  }

  const isMatch = await bycrypt.compare(password, user.password);

  if(!isMatch){
    res.status(422).json({message: "Password Incorrect"});
    return;
  }

  const token = jwt.sign({ userId: user._id}, "ArmanWebsite");

res.status(201).json({token});

}

