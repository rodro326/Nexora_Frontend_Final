import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

app.get("/", (req, res) => {
  res.json({
    message: "Nexora AI Backend is running",
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const prompt = `
You are the AI Power Assistant for nexora Mobile.

Help users with:
- Mobile and inverter sizing
- Battery capacity
- Backup hours
- Solar systems
- Power load calculations
- Appliance wattage
- Home, office, shop and factory power requirements

Give practical, simple and easy-to-understand answers.

If the user provides appliance quantities, wattage, load,
or backup hours, use those numbers in your reasoning.

Do not invent exact product prices.
For electrical installation and safety-critical decisions,
recommend verification by a qualified technician.

User message:
${message}
`;

    const result = await model.generateContent(prompt);

    const reply = result.response.text();

    res.json({
      reply,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    res.status(500).json({
      error: "AI response failed",
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Nexora AI Backend running at http://localhost:${PORT}`
  );
});
