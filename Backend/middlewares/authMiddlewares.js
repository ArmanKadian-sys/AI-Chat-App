const jwt = require("jsonwebtoken");

module.exports.isLoggedIn=(req, res, next)=>{
    const token=req.headers.authentication.split(" ")[1];
    if(!token){
      res.status(401).json({message:"Unauthorised Access"});
      return;
    }
    let finalToken=null;
  
    try{
       finalToken=jwt.verify(token, "ArmanWebsite");
       console.log("This is final token ",finalToken);
    }
    catch(error){
      res.status(401).json({message:"Unauthorised access"});
      return
    } 
   
    const {userId}=finalToken;
    req.userId=userId;
    
    next();
  
}

