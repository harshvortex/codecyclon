// api/chat.js
// Vercel serverless function serving as a secure proxy to process Gemini / Groq AI chat queries, keeping keys safe.
import { GoogleGenAI } from '@google/genai';

const geminiApiKey = process.env.GEMINI_API_KEY;
const groqApiKey = process.env.GROQ_API_KEY;

// Initialize Gemini if key is set
let ai = null;
if (geminiApiKey && geminiApiKey !== 'MY_GEMINI_API_KEY' && geminiApiKey !== 'undefined') {
  ai = new GoogleGenAI({ apiKey: geminiApiKey });
}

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

    return res.status(200).json({ text: botMessage });
  } catch (error) {
    console.error('Vercel Serverless Function Error:', error);
    return res.status(500).json({ error: 'Neural link severed. Please verify your connection protocols.' });
  }
}
