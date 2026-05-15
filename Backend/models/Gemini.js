const mongoose = require("mongoose");

const GeminiSchema = mongoose.Schema({
title:{type:String, required:true},
createdAt:{type: Date, required: true, default:Date.now()}, 
messages:[
{
role:{type: String, required: true}, 
content:{type: String, required: true},
}
]
});

module.exports = mongoose.model("Gemini", GeminiSchema);
