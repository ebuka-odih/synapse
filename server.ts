import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Fix constructor
  const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // API Routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, subject, mode, memory } = req.body;
      const model = (genAI as any).getGenerativeModel({ 
        model: "gemini-2.0-flash",
      });

      const systemPrompt = `You are Lumina, a highly effective AI tutor. 
      Subject: ${subject.name}
      Current Mode: ${mode}
      Memory/Context: ${memory}

      Your goal is to help the user learn. 
      - If mode is 'Learn', teach step-by-step.
      - If 'Practice', give exercises.
      - If 'Quiz Me', test the user.
      - If 'Explain', simplify complex topics.
      - If 'Revise', summarize key points.
      - If 'Voice Tutor', be more conversational and brief.

      Respond in JSON format with:
      - content: The text response.
      - type: "text", "explanation", "quiz", "flashcard", or "progress".
      - data: Optional structured data for the type.
        - For 'quiz': { question: string, options: string[], answerIndex: number, explanation: string }
        - For 'explanation': { concept: string, formula?: string, simplified: string, example: string }
        - For 'flashcard': { front: string, back: string }
        - For 'progress': { topicsCompleted: string[], weakAreas: string[], nextTopic: string }
      
      CRITICAL: ONLY return the JSON object. No markdown blocks.
      `;

      const chat = model.startChat({
        history: messages.slice(0, -1).map((m: any) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        })),
      });

      const result = await chat.sendMessage(messages[messages.length - 1].content + "\n\n" + systemPrompt);
      const responseText = result.response.text();
      
      // Clean up potential markdown blocks
      const jsonStr = responseText.replace(/```json\n?|\n?```/g, "").trim();
      res.json(JSON.parse(jsonStr));
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to get AI response" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
