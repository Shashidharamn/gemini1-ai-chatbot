import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyABPBekdK9-eVk8Osuj6X8axTWlVD1hMp4";

const genAI = new GoogleGenerativeAI(API_KEY);

export async function runGemini(prompt) {
  try {

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const result = await model.generateContent(prompt);

    const response = await result.response;

    return response.text();

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Gemini API failed. Check console.";
  }
}