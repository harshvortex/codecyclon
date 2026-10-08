import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import nodemailer from "nodemailer";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const PORT = 3000;
const PRIMARY_GMAIL = process.env.NOTIFICATION_EMAIL || "harshvortex001@gmail.com";

app.use(express.json());

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "codecyclon-api" });
});

// Project Brief Inquiry Handler - Sends via Resend or Nodemailer to harshvortex001@gmail.com & logs persistently
const handleInquiryRequest = async (req: express.Request, res: express.Response) => {
  const { 
    name, 
    email, 
    company, 
    engagementType, 
    objective, 
    budget, 
    timeline, 
    projectBrief, 
    brief 
  } = req.body || {};

  const effectiveName = (name || "").trim();
  const effectiveEmail = (email || "").trim();
  const effectiveCompany = (company || "").trim() || "Not specified";
  const effectiveEngagement = (engagementType || objective || "Custom Software Architecture").trim();
  const effectiveBudget = (budget || "Custom Scope").trim();
  const effectiveTimeline = (timeline || "Standard (4–8 Weeks)").trim();
  const effectiveBrief = (projectBrief || brief || "").trim();

  if (!effectiveName || !effectiveEmail || !effectiveBrief) {
    return res.status(400).json({ error: "Name, email, and project brief are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(effectiveEmail)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  const submission = {
    id: `inq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    recipient: PRIMARY_GMAIL,
    name: effectiveName,
    email: effectiveEmail,
    company: effectiveCompany,
    engagementType: effectiveEngagement,
    budget: effectiveBudget,
    timeline: effectiveTimeline,
    projectBrief: effectiveBrief,
    clientIp: req.ip || req.headers["x-forwarded-for"] || "internal",
  };

  // 1. Persistent file logging so no client brief is ever misplaced
  try {
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, "inquiries.json");
    let inquiries: any[] = [];
    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, "utf-8");
        inquiries = JSON.parse(raw);
      } catch {
        inquiries = [];
      }
    }
    inquiries.unshift(submission);
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), "utf-8");
    console.log(`[Codecyclon] Project inquiry saved for ${PRIMARY_GMAIL} from ${effectiveEmail} (${effectiveName})`);
  } catch (fsErr) {
    console.warn("[Codecyclon] Failed to write to inquiries.json:", fsErr);
  }

  // 2. Email Dispatch via Resend or Nodemailer
  let emailDispatched = false;
  let emailProvider = "none";
  let emailError: string | null = null;

  const emailSubject = `[New Project Brief] ${effectiveName} (${effectiveCompany}) — ${effectiveEngagement}`;
  const textBody = `NEW CODECYCLON PROJECT BRIEF\n
Submitted: ${submission.timestamp}
Reference: ${submission.id}

Client Name: ${effectiveName}
Work Email: ${effectiveEmail}
Company: ${effectiveCompany}
Engagement Type: ${effectiveEngagement}
Budget Tier: ${effectiveBudget}
Timeline: ${effectiveTimeline}

PROJECT BRIEF:
${effectiveBrief}
`;

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #0f172a;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #0f172a; font-size: 22px; font-weight: 800; letter-spacing: -0.02em;">
          New Project Inquiry <span style="color: #0284c7;">· Codecyclon</span>
        </h2>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: #64748b;">
          Reference: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">${submission.id}</code> · ${submission.timestamp}
        </p>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #64748b; width: 140px; font-weight: 600;">Full Name:</td>
          <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${effectiveName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Work Email:</td>
          <td style="padding: 8px 0;"><a href="mailto:${effectiveEmail}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${effectiveEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Company / Org:</td>
          <td style="padding: 8px 0; color: #0f172a;">${effectiveCompany}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Engagement Type:</td>
          <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${effectiveEngagement}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Budget Tier:</td>
          <td style="padding: 8px 0; color: #0f172a;">${effectiveBudget}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Timeline:</td>
          <td style="padding: 8px 0; color: #0f172a;">${effectiveTimeline}</td>
        </tr>
      </table>

      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-top: 10px;">
        <h3 style="margin: 0 0 12px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569;">
          Project Brief & Technical Specifications:
        </h3>
        <p style="margin: 0; white-space: pre-wrap; font-size: 14px; line-height: 1.65; color: #1e293b;">${effectiveBrief}</p>
      </div>

      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #f1f5f9; font-size: 12px; color: #94a3b8; text-align: center;">
        Direct reply will route to <a href="mailto:${effectiveEmail}" style="color: #64748b;">${effectiveEmail}</a>.
      </div>
    </div>
  `;

  // A. Resend (if RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && resendKey !== "undefined") {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);
      const resendResponse = await resend.emails.send({
        from: "Codecyclon Portal <onboarding@resend.dev>",
        to: PRIMARY_GMAIL,
        replyTo: effectiveEmail,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      });

      if (resendResponse.error) {
        throw new Error(resendResponse.error.message);
      }

      emailDispatched = true;
      emailProvider = "resend";
      console.log(`[Codecyclon] Brief sent via Resend to ${PRIMARY_GMAIL}`);
    } catch (err: any) {
      emailError = err?.message || "Resend dispatch failed";
      console.warn("[Codecyclon] Resend issue, falling back to Nodemailer:", emailError);
    }
  }

  // B. Nodemailer SMTP (if SMTP credentials configured and Resend not used)
  if (!emailDispatched) {
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"Codecyclon Portal" <${smtpUser}>`,
          to: PRIMARY_GMAIL,
          replyTo: effectiveEmail,
          subject: emailSubject,
          text: textBody,
          html: htmlBody,
        });
        emailDispatched = true;
        emailProvider = "nodemailer";
        console.log(`[Codecyclon] SMTP email dispatched successfully to ${PRIMARY_GMAIL}`);
      } catch (err: any) {
        emailError = err?.message || "Failed to dispatch via SMTP";
        console.warn("[Codecyclon] Nodemailer dispatch issue:", emailError);
      }
    }
  }

  return res.json({
    success: true,
    message: `Project brief successfully submitted and routed to ${PRIMARY_GMAIL}`,
    recipient: PRIMARY_GMAIL,
    submissionId: submission.id,
    emailDispatched,
    emailProvider,
    emailError,
  });
};

// Mount handlers on both /api/inquiry, /api/inquiry.js, and legacy /api/inquire
app.post("/api/inquiry", handleInquiryRequest);
app.post("/api/inquiry.js", handleInquiryRequest);
app.post("/api/inquire", handleInquiryRequest);

// Admin inquiry list retrieval endpoint
app.get("/api/inquiries", (_req, res) => {
  try {
    const filePath = path.join(process.cwd(), "data", "inquiries.json");
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      return res.json({ success: true, count: data.length, inquiries: data });
    }
    return res.json({ success: true, count: 0, inquiries: [] });
  } catch (err: any) {
    return res.status(500).json({ error: "Failed to read inquiries log" });
  }
});

// AI Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages format invalid" });
  }

  try {
    const userMessage = messages[messages.length - 1]?.content || "";

    const systemPrompt = `You are Arch, the Virtual Strategic Project Architect for Codecyclon, a premier software development agency based in India led by Harshwardhan (Founder).

Your mission:
1. Help clients refine their software plans by asking simple, practical questions about their goals (what they want to build, current software challenges, timeline, or maintenance needs).
2. Transparent Pricing Tiers (market-adjusted rates):
   - **Audit / Small Fix**: ₹15,000 – ₹35,000 ($199 – $450). Low-risk first engagement. 3–7 day turnaround.
   - **MVP Build**: ₹60,000 – ₹1,50,000 ($750 – $1,800). Our real entry tier for functional validation. 2–4 weeks.
   - **Full System**: ₹1,50,000 – ₹3,50,000 ($1,800 – $4,200). Comprehensive custom software architecture. 4–8 weeks.
   - **Retainer**: ₹25,000 – ₹50,000/mo ($320 – $650/mo). Realistic dedicated engineering scope, honest direct communication, no fake '24/7' claims.
3. Clarify that while you help organize their requirements, a real human developer (Harshwardhan) will personally review their brief.
4. Keep the tone confident, visionary, technically precise, slightly poetic, and non-salesy.
5. CTA: Gently encourage them to initiate a project brief, book a discovery call, email directly at '${PRIMARY_GMAIL}', or message on WhatsApp at '+91 9520535135'.

Current Strategic Query: ${userMessage}`;

    const geminiApiKey = process.env.GEMINI_API_KEY;
    const groqApiKey = process.env.GROQ_API_KEY;

    let botMessage = "";

    // Prefer Gemini when key is present
    if (geminiApiKey && geminiApiKey !== "MY_GEMINI_API_KEY" && geminiApiKey !== "undefined") {
      const ai = new GoogleGenAI({ apiKey: geminiApiKey });
      const modelName = process.env.GEMINI_MODEL || "gemini-3.6-flash";
      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          {
            role: "user",
            parts: [{ text: systemPrompt }],
          },
        ],
      });
      botMessage = response.text || "";
    } else if (groqApiKey && groqApiKey !== "MY_GROQ_API_KEY" && groqApiKey !== "undefined") {
      const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: systemPrompt,
            },
          ],
        }),
      });

      if (!groqResponse.ok) {
        const errText = await groqResponse.text();
        throw new Error(`Groq API error state: ${groqResponse.status} - ${errText}`);
      }

      const groqData = await groqResponse.json();
      botMessage = groqData.choices?.[0]?.message?.content || "";
    } else {
      // Graceful fallback when API key is pending configuration in environment
      botMessage = `Greetings. I am Arch, the neural architect at Codecyclon.

To activate live intelligent reasoning with Gemini Flash, please set your \`GEMINI_API_KEY\` in your environment settings.

In the meantime, our core engineering team is standing by to architect your solution:
- **Systems & App Development**: High-performance React/Next.js platforms and mobile architectures.
- **Strategic Consultancy**: Comprehensive codebase audits and system roadmaps.
- **Legacy Modernization**: Refactoring debt and secure cloud migrations.
- **Ops & Retainers**: 24/7 reliability and proactive maintenance.

Direct line to engineering:
- **Email**: ${PRIMARY_GMAIL}
- **WhatsApp**: +91 9520535135
- **Initiate**: Navigate to our Initiate portal to submit project specifications.`;
    }

    if (!botMessage) {
      botMessage = "Operational disruption detected. Please re-synchronize your query.";
    }

    return res.json({ text: botMessage });
  } catch (error) {
    console.error("Express Chat Route Error:", error);
    return res.status(500).json({ error: "Neural link severed. Please verify your connection protocols." });
  }
});

// Gemini server-side endpoint accepting { prompt }
app.post("/api/gemini", async (req, res) => {
  const { prompt } = req.body || {};
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: 'Missing or invalid "prompt" parameter in request body' });
  }

  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey || geminiApiKey === "MY_GEMINI_API_KEY" || geminiApiKey === "undefined") {
    return res.status(500).json({ error: "GEMINI_API_KEY environment variable is not configured." });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    const modelName = process.env.GEMINI_MODEL || "gemini-3.6-flash";
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });

    const text = response.text || "";
    return res.json({ text, response: text });
  } catch (error: any) {
    console.error("Express /api/gemini Error:", error);
    return res.status(500).json({
      error: error?.message || "An error occurred while communicating with the Gemini API."
    });
  }
});

// Mount Vite middleware in development, or serve static dist in production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Codecyclon] Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
