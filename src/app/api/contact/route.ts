import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolioData";

const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function field(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = field(body?.name);
    const email = field(body?.email);
    const message = field(body?.message);

    // Honeypot: real visitors never see or fill this field. Pretend success so bots don't retry.
    if (field(body?.company)) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 });
    }

    if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
      return NextResponse.json({ error: "One of the fields is too long" }, { status: 400 });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || portfolioData.contact.email;

    // Without a Resend key (local development) the message is only logged.
    if (!apiKey) {
      console.log("\n--- MOCK CONTACT FORM SUBMISSION ---");
      console.log(`From: ${name} <${email}>`);
      console.log(`Message: ${message}`);
      console.log("------------------------------------\n");
      return NextResponse.json({ success: true, mock: true });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Portfolio Form <onboarding@resend.dev>",
        to: recipientEmail,
        reply_to: email,
        subject: `Portfolio contact: ${name.replace(/[\r\n]+/g, " ")}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
               <p><strong>Email:</strong> ${escapeHtml(email)}</p>
               <p><strong>Message:</strong></p>
               <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Email service rejected the message" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
