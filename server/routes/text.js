
import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const MODEL = "gemini-3.8-flash";
router.post("/", async (req, res) => {
  try {
    const { messages, responseStyle = "balanced" } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Please provide a message."
      });
    }

    const styleInstructions = {
      balanced:
        "Give clear, helpful and well-explained answers. Use examples when useful.",
      creative:
        "Be imaginative, engaging and creative. Explore interesting ideas and examples.",
      precise:
        "Give concise, direct and accurate answers. Avoid unnecessary explanations."
    };

    const selectedStyle =
      styleInstructions[responseStyle] ||
      styleInstructions.balanced;

    const contents = [
      {
        role: "user",
        parts: [{
          text: `You are OmniAI, a helpful AI assistant. ${selectedStyle}`
        }]
      },
      ...messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: String(msg.content || "") }]
      }))
    ];

    console.log("Gemini model selected:", MODEL);

    const response = await ai.models.generateContent({
      model: MODEL,
      contents
    });

    const reply = response.text;

    if (!reply || !reply.trim()) {
      throw new Error("Gemini returned an empty response.");
    }

    res.json({
      success: true,
      reply
    });

  } catch (error) {
    console.error("Gemini Text AI Error:", error);

    res.status(500).json({
      success: false,
      error: "Gemini text generation failed. Please try again."
    });
  }
});

export default router;
