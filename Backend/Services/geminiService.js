const { GoogleGenAI } = require("@google/genai");
const ENV=process.env.NODE_ENV || 'production';
require("dotenv").config({
  path:`.env.${ENV}`
});

const ai = new GoogleGenAI({apiKey:process.env.API_KEY});

const CongfigureGemini={
  role:"system", 
  content:"Always give precise reply"
}

module.exports.createTitle=async(content)=>{
  const contents=content+","+"summarize this in 4 words";
  const model=process.env.MODEL;
  const response = await ai.models.generateContent({ model, contents});
  return response.text;

}

module.exports.callGemini=async(content, history=[])=>{
  const userMessage={role:"user", content}
  const tomod=[CongfigureGemini, ...history, userMessage];
  const contents=tomod.map(item=>`${item.role}:${item.content}`).join("\n");
  const model=process.env.MODEL;
  const response = await ai.models.generateContent({ model, contents});

  return response.text;
}




