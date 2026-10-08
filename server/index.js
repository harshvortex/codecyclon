// server/index.js
// Express secure proxy server to process Gemini 2.0 Flash AI requests, keeping the GEMINI_API_KEY hidden from the client browser bundle.

import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

// Load local environment files
dotenv.config({ path: '.env.local' });
dotenv.config();

const app = express();
app.use(express.json());

const geminiApiKey = process.env.GEMINI_API_KEY;
const groqApiKey = process.env.GROQ_API_KEY;

if (
  (!geminiApiKey || geminiApiKey === 'MY_GEMINI_API_KEY' || geminiApiKey === 'undefined') &&
  (!groqApiKey || groqApiKey === 'MY_GROQ_API_KEY' || groqApiKey === 'undefined')
) {
  console.warn('WARNING: Neither GEMINI_API_KEY nor GROQ_API_KEY is configured in the environment variables.');
}

// Initialize Gemini if key is set
let ai = null;
if (geminiApiKey && geminiApiKey !== 'MY_GEMINI_API_KEY' && geminiApiKey !== 'undefined') {
  ai = new GoogleGenAI({ apiKey: geminiApiKey });
}

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages format invalid' });
  }

  try {
    const userMessage = messages[messages.length - 1]?.content || "";

    const systemPrompt = `You are the Virtual Project Assistant for Codecyclon, a hands-on technology consulting and engineering agency led by Harshwardhan (Founder).

Your mission:
1. Help clients refine their software plans by asking simple, practical questions about their goals (what they want to build, current software challenges, timeline, or maintenance needs).
2. Explain our 4 core practical service areas:
   - Systems & App Development (building clean custom apps, websites, or databases from scratch)
   - Strategic Tech Consultancy (solving operational problems, auditing codebase architecture, mapping roadmaps)
   - Legacy Modernization & Upgrades (cleaning technical debt, refactoring old stacks, migrating to cloud)
   - Ops & Dedicated Maintenance (running existing software, keeping servers secure, database backups, uptime SLAs)
3. Clarify that while you help organize their requirements, a real human developer (Harshwardhan) will personally review their brief.
4. Keep the tone warm, clear, professional, and client-centric. Avoid overly futuristic sci-fi jargon.
5. CTA: Gently encourage them to book a discovery call or email us at 'harshvortex001@gmail.com' or message us on WhatsApp at '+91 9520535135'.

Current Strategic Query: ${userMessage}`;

    let botMessage = "";

    // Decide which engine to run based on available keys
    if (groqApiKey && groqApiKey !== 'MY_GROQ_API_KEY' && groqApiKey !== 'undefined') {
      const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${groqApiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: systemPrompt
            }
          ]
        })
      });

      if (!groqResponse.ok) {
        const errText = await groqResponse.text();
        throw new Error(`Groq API error state: ${groqResponse.status} - ${errText}`);
      }

      const groqData = await groqResponse.json();
      botMessage = groqData.choices?.[0]?.message?.content || "";
    } else if (ai) {
      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || 'gemini-3.6-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: systemPrompt }]
          }
        ]
      });
      botMessage = response.text || "";
    } else {
      throw new Error("No valid GEMINI_API_KEY or GROQ_API_KEY detected in server configuration.");
    }

    if (!botMessage) {
      botMessage = "Operational disruption detected. Please re-synchronize your query.";
    }

    res.json({ text: botMessage });
  } catch (error) {
    console.error('Express Proxy Error:', error);
    res.status(500).json({ error: 'Neural link severed. Please verify your connection protocols.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[Codecyclon Secure Proxy] Server running on port ${PORT}`);
});
