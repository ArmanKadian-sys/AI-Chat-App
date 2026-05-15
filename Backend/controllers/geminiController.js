const {callGemini, createTitle} = require("../Services/geminiService.js");
const Gemini = require("../models/Gemini.js");
const User = require("../models/User.js");

module.exports.getGemini=async(req, res, next)=>{
  
  let result=null;
  try{
    result = await User.findById(req.userId).populate("messageHistory");
  }
  catch(error){
    res.status(500).json({message:error.message});
    return;
  }
  
  
  res.status(200).json({result});
  return;}

module.exports.postGemini=async(req, res, next)=>{
  const id=req.userId;
 
  const {content}=req.body;

  let title=null;
  let response=null;
  let result=null;


  try{
    title=await createTitle(content);
    response=await callGemini(content);
    // response="Demo Response for Testing";
    // title="Demo Title for Testing";
  }
  catch(error){
     console.log("'This is the error ",error);
    res.status(500).json({message: "Gemini quota exceeded. Try again later."});
    return;
  }


  const geminis=new Gemini({
    title,
    messages:[
      {role: "user", content}, {role: "Assistant", content: response}
    ] 
  })


  try{
  result= await geminis.save();
  }
  catch(error){
    console.log("'This is the error ",error);
    res.status(500).json({message: error.message});
    return; 
  }

  let extracted_user=null;


try{
extracted_user = await User.findById(id);
}
catch(error){
  console.log("'This is the error ",error);

  res.status(500).json({message: error.message});
  return;
}
  
let extracted_messageHistory=[result._id, ...extracted_user.messageHistory];
  
try{
await User.findByIdAndUpdate(id,{messageHistory:extracted_messageHistory});
}
catch(error){
  console.log("'This is the error ",error);
  res.status(500).json({message:error.message});
  return;
}
  console.log("'This is result ",result);

  res.status(201).json({result});
  return;
}

module.exports.putGemini=async(req, res, next)=>{
  
  const {content}=req.body;
  const {id}=req.params;
  let result=null;
  let response=null;


  try{
   result=await Gemini.findById(id);
  response=await callGemini(content,result.messages);
  // response="Demo Response for Testing";
  }
  catch(error){
    res.status(500).json({message:"Gemini quota exceeded. Try again later."});
    return;
  }
  

  const new_messages=[...result.messages, {role: "user", content}, {role: "Assistant", content:response}];
  let reaction=null;

  try{
   reaction= await Gemini.findByIdAndUpdate(id, {messages:new_messages}, {new:true});
  }
  catch{
    res.status(500).json({message:error.message});
    return;
  }
  console.log("This is reaction ", reaction);
  res.status(201).json({reaction});
  return;}

module.exports.deleteGemini=async(req, res, next)=>{

  const userId=req.userId;
  const {id}=req.params;
  let result=null;
  let extracted_user=null;

  try{
  result=await Gemini.findByIdAndDelete(id);
  extracted_user = await User.findById(userId);
  }
  catch(error){   
    console.log("'This is the error ",error);
    res.status(500).json({message: error.message});
  return;
  }


let extracted_messageHistory=extracted_user.messageHistory.filter((item)=>{
  if(item==id){
    return false
  }
  else{
    return true;
  }
});
 

try{
User.findByIdAndUpdate(id,{messageHistory:extracted_messageHistory});
}
catch{
  console.log("'This is the error 2",error);
  res.status(500).json({message:error.message});
  return;
}

  res.status(200).json({message:"Deleted the Chat"});
  return;


}
