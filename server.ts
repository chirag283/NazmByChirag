import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini SDK lazily / safely on server
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", name: "NazmVerse API", brand: "Nazm By Chirag" });
  });

  // AI Assistant Route
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const { prompt, type, context, style } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is missing in server environment variables.",
        });
      }

      let systemInstruction = "You are NazmVerse AI, an elite literary assistant, poetry expert, and creative editor for Nazm By Chirag platform.";
      
      if (type === "poetry_assistant") {
        systemInstruction += " You specialize in Hindi, Urdu, Ghazal, Nazm, Shayari, and English poetry. Provide evocative, beautifully formatted verses with proper rhyme scheme (Kafiya/Radif if applicable), rhythm, and emotion.";
      } else if (type === "grammar_flow") {
        systemInstruction += " Analyze the provided text for grammatical elegance, poetic meter, flow, and emotion. Return constructive feedback and a refined version.";
      } else if (type === "title_seo") {
        systemInstruction += " Generate 5 striking, poetic, and engaging titles along with SEO meta description and keywords for literary content.";
      } else if (type === "summary") {
        systemInstruction += " Create a deep, evocative summary and key theme breakdown for the provided story, book, or blog post.";
      } else if (type === "recommendation") {
        systemInstruction += " Recommend literary pieces, poetry themes, or book categories based on the user's mood or prompt.";
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt || "Write a beautiful short Hindi Nazm about Jaipur evening",
        config: {
          systemInstruction,
          temperature: style === "creative" ? 0.9 : 0.7,
        },
      });

      res.json({ result: response.text });
    } catch (err: any) {
      console.error("AI Generation error:", err);
      res.status(500).json({ error: err.message || "AI generation failed." });
    }
  });

  // Vite middleware or static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NazmVerse server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
