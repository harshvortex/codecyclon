// api/inquiry.js
// Vercel serverless function to receive project brief inquiries and dispatch them via Resend or Nodemailer to harshvortex001@gmail.com.

import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

const RECIPIENT_EMAIL = process.env.NOTIFICATION_EMAIL || 'harshvortex001@gmail.com';

export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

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

  const effectiveName = (name || '').trim();
  const effectiveEmail = (email || '').trim();
  const effectiveCompany = (company || '').trim() || 'Not specified';
  const effectiveEngagement = (engagementType || objective || 'Custom Software Architecture').trim();
  const effectiveBudget = (budget || 'Custom Scope').trim();
  const effectiveTimeline = (timeline || 'Standard (4–8 Weeks)').trim();
  const effectiveBrief = (projectBrief || brief || '').trim();

  // Basic client-side/server-side validation
  if (!effectiveName || !effectiveEmail || !effectiveBrief) {
    return res.status(400).json({
      error: 'Name, email, and project brief are required.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(effectiveEmail)) {
    return res.status(400).json({
      error: 'Please provide a valid email address.'
    });
  }

  const submissionTime = new Date().toISOString();
  const submissionId = `inq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  // Formatted email content
  const emailSubject = `[New Project Brief] ${effectiveName} (${effectiveCompany}) — ${effectiveEngagement}`;
  const textBody = `NEW CODECYCLON PROJECT BRIEF
===========================================
Timestamp: ${submissionTime}
Reference: ${submissionId}

CLIENT DETAILS:
- Full Name: ${effectiveName}
- Work Email: ${effectiveEmail}
- Company / Org: ${effectiveCompany}

PROJECT SCOPE:
- Engagement Type: ${effectiveEngagement}
- Investment Tier: ${effectiveBudget}
- Deployment Target: ${effectiveTimeline}

REQUIREMENTS & BRIEF:
${effectiveBrief}

===========================================
Submitted directly via Codecyclon Portal.`;

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #0f172a;">
      <div style="border-bottom: 2px solid #0284c7; padding-bottom: 16px; margin-bottom: 20px;">
        <h2 style="margin: 0; color: #0f172a; font-size: 22px; font-weight: 800; letter-spacing: -0.02em;">
          New Project Inquiry <span style="color: #0284c7;">· Codecyclon</span>
        </h2>
        <p style="margin: 6px 0 0 0; font-size: 13px; color: #64748b;">
          Reference: <code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px;">${submissionId}</code> · ${submissionTime}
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
        Direct reply will go to <a href="mailto:${effectiveEmail}" style="color: #64748b;">${effectiveEmail}</a>.
      </div>
    </div>
  `;

  let emailSent = false;
  let emailProvider = 'none';
  let emailError = null;

  // 1. Try Resend if RESEND_API_KEY is configured
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey && resendApiKey !== 'undefined') {
    try {
      const { Resend } = await import('resend');
      const resendClient = new Resend(resendApiKey);
      const resendResult = await resendClient.emails.send({
        from: 'Codecyclon Inquiry <onboarding@resend.dev>',
        to: RECIPIENT_EMAIL,
        replyTo: effectiveEmail,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      });

      if (resendResult.error) {
        throw new Error(resendResult.error.message || 'Resend dispatch failed');
      }

      emailSent = true;
      emailProvider = 'resend';
      console.log(`[Codecyclon] Brief sent via Resend to ${RECIPIENT_EMAIL}`);
    } catch (err) {
      emailError = err?.message || 'Resend dispatch failed';
      console.warn('[Codecyclon] Resend error, falling back to Nodemailer:', emailError);
    }
  }

  // 2. Try Nodemailer if SMTP credentials are configured and Resend wasn't used
  if (!emailSent) {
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
          to: RECIPIENT_EMAIL,
          replyTo: effectiveEmail,
          subject: emailSubject,
          text: textBody,
          html: htmlBody,
        });

        emailSent = true;
        emailProvider = 'nodemailer';
        console.log(`[Codecyclon] Brief sent via Nodemailer SMTP to ${RECIPIENT_EMAIL}`);
      } catch (err) {
        emailError = err?.message || 'Nodemailer SMTP failed';
        console.warn('[Codecyclon] Nodemailer SMTP error:', emailError);
      }
    }
  }

  // 3. Fallback: Log to data/inquiries.json locally so submissions are never dropped
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, 'inquiries.json');
    let inquiries = [];
    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, 'utf-8');
        inquiries = JSON.parse(raw);
      } catch {
        inquiries = [];
      }
    }
    inquiries.unshift({
      id: submissionId,
      timestamp: submissionTime,
      recipient: RECIPIENT_EMAIL,
      name: effectiveName,
      email: effectiveEmail,
      company: effectiveCompany,
      engagementType: effectiveEngagement,
      budget: effectiveBudget,
      timeline: effectiveTimeline,
      projectBrief: effectiveBrief,
      emailSent,
      emailProvider,
    });
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), 'utf-8');
  } catch (fsErr) {
    console.warn('[Codecyclon] Local inquiry persistence warning:', fsErr);
  }

  return res.status(200).json({
    success: true,
    message: `Project brief successfully submitted and queued for ${RECIPIENT_EMAIL}`,
    recipient: RECIPIENT_EMAIL,
    submissionId,
    emailSent,
    emailProvider,
    emailError,
  });
}
