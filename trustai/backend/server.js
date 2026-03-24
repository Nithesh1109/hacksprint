const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// Groq uses OpenAI-compatible SDK
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

app.post("/api/ask", async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: "Query required" });

  try {
    const completion = await groq.chat.completions.create({
     model: "llama-3.3-70b-versatile",
      max_tokens: 300,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful customer support AI for a startup. Be concise, clear, and friendly. Answer in 2-4 sentences max.",
        },
        { role: "user", content: query },
      ],
    });
    res.json({ response: completion.choices[0].message.content });
  } catch (err) {
    console.error("Groq error:", err.message);
    res.status(500).json({ error: "AI service failed", details: err.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ TrustAI Backend running on port ${PORT}`));
