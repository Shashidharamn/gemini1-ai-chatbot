import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI("AIzaSyABPBekdK9-eVk8Osuj6X8axTWlVD1hMp4");

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest"
    });

    const result = await model.generateContent(message);

    const response = result.response.text();

    res.json({ reply: response });

  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({ reply: "Error getting Gemini response" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});