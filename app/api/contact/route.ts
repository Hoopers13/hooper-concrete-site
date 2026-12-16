import { NextRequest, NextResponse } from "next/server";

// Minimum time (ms) a visitor must spend on the page before a submission is accepted; faster = bot.
const MIN_SESSION_MS = 5000;

export async function POST(req: NextRequest) {
  const { name, email, phone, projectType, location, message, elapsedMs } = await req.json();

  if (typeof elapsedMs !== "number" || elapsedMs < MIN_SESSION_MS) {
    return NextResponse.json({ error: "Submission rejected" }, { status: 422 });
  }

  // Use your Resend API key from environment variables
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL || "estimating@hooperandsonsconcrete.com";
  const to = process.env.CONTACT_TO_EMAIL || "estimating@hooperandsonsconcrete.com";
  if (!RESEND_API_KEY || !from || !to) {
    return NextResponse.json({ error: "Contact email is not configured" }, { status: 503 });
  }

  // Prepare the email payload
  const payload = {
    from,
    to,
    subject: `New Contact Form Submission from ${name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Project Type:</strong> ${projectType}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `,
  };

  // Send the email using Resend API
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    return NextResponse.json({ error: error.message || "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
