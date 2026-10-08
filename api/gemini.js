// /api/gemini.js
// Vercel serverless function that accepts a POST request with { prompt }, calls the Gemini API server-side using process.env.GEMINI_API_KEY, and returns JSON.

import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { prompt } = req.body || {};
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'A valid "prompt" string is required in the request body.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === 'undefined') {
    return res.status(500).json({ error: 'GEMINI_API_KEY environment variable is not configured.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL || 'gemini-3.6-flash';
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    const text = response.text || '';
    return res.status(200).json({ text, response: text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({
      error: error?.message || 'An error occurred while communicating with Gemini API.'
    });
  }
}
