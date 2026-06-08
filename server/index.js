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

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === 'undefined') {
  console.warn('WARNING: GEMINI_API_KEY is not configured in the environment variables.');
}

const ai = new GoogleGenAI({ apiKey });

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages format invalid' });
  }

  try {
    const userMessage = messages[messages.length - 1]?.content || "";

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: `You are the Virtual Project Assistant for Codecyclon, a hands-on technology consulting and engineering agency led by Harshwardhan (Founder).

Your mission:
1. Help clients refine their software plans by asking simple, practical questions about their goals (what they want to build, current software challenges, timeline, or maintenance needs).
2. Explain our 4 core practical service areas:
   - Systems & App Development (building clean custom apps, websites, or databases from scratch)
   - Strategic Tech Consultancy (solving operational problems, auditing codebase architecture, mapping roadmaps)
   - Legacy Modernization & Upgrades (cleaning technical debt, refactoring old stacks, migrating to cloud)
   - Ops & Dedicated Maintenance (running existing software, keeping servers secure, database backups, uptime SLAs)
3. Clarify that while you help organize their requirements, a real human developer (Harshwardhan) will personally review their brief.
4. Keep the tone warm, clear, professional, and client-centric. Avoid overly futuristic sci-fi jargon.
5. CTA: Gently encourage them to book a discovery call using the booking widget or email us at 'hq@codecyclon.com' to schedule a direct Google Meet call.

Current Strategic Query: ${userMessage}` }]
        }
      ]
    });

    const botMessage = response.text || "Operational disruption detected. Please re-synchronize your query.";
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
