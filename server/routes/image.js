
import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const MODEL = "gemini-2.5-flash-image";

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (
      !prompt ||
      typeof prompt !== "string" ||
      !prompt.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please enter an image prompt."
      });
    }

    // Generate image with Gemini
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt.trim()
    });

    // Extract generated image
    const parts =
      response.candidates?.[0]?.content?.parts || [];

    const imagePart = parts.find(
      (part) => part.inlineData?.data
    );

    if (!imagePart) {
      throw new Error("Gemini did not return an image.");
    }

    const imageBase64 = imagePart.inlineData.data;
    const mimeType =
      imagePart.inlineData.mimeType || "image/png";

    // Return image to React
    res.json({
      success: true,
      image: imageBase64,
      mimeType
    });

  } catch (error) {
    console.error(
      "Gemini Image AI Error:",
      error.message
    );

    res.status(500).json({
      success: false,
      error:
        error.message || "Image generation failed. Please try again."
    });
  }
});

export default router;
