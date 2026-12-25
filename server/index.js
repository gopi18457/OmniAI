import "dotenv/config";

import express from "express";
import cors from "cors";
import imageRouter from "./routes/image.js";
import textRouter from "./routes/text.js";

console.log("Token loaded:", !!process.env.CLOUDFLARE_API_TOKEN);
console.log("Account ID loaded:", !!process.env.CLOUDFLARE_ACCOUNT_ID);
console.log("Gemini key loaded:", !!process.env.GEMINI_API_KEY);



const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://omni-ai-orpin.vercel.app"
  ]
}));

app.use(express.json({ limit: "2mb" }));

app.use("/api/ai/image", imageRouter);
app.use("/api/ai/text", textRouter);

app.get("/", (req, res) => {
  res.send("OmniAI Backend is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`OmniAI server running on port ${PORT}`);
});