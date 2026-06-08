// api/chat.js
// Vercel serverless function serving as a secure proxy to process Gemini AI chat queries in production, preventing GEMINI_API_KEY leaks.
import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export default async function handler(req, res) {
  // Only allow POST request
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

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
    return res.status(200).json({ text: botMessage });
  } catch (error) {
    console.error('Vercel Serverless Function Error:', error);
    return res.status(500).json({ error: 'Neural link severed. Please verify your connection protocols.' });
  }
}
