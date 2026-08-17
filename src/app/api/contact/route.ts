import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Validation checks
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || "naveen.sivakumar@example.com";
    const defaultSubject = `Contact Form: Message from ${name}`;

    // Mocking submission if no Resend key is provided (useful for development)
    if (!apiKey) {
      console.log("\n--- MOCK CONTACT FORM SUBMISSION ---");
      console.log(`From: ${name} <${email}>`);
      console.log(`Message: ${message}`);
      console.log("------------------------------------\n");
      return NextResponse.json({ success: true, mock: true });
    }

    // Real send action using Resend API
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Portfolio Form <onboarding@resend.dev>",
        to: recipientEmail,
        subject: defaultSubject,
        html: `<p><strong>Sender Name:</strong> ${name}</p>
               <p><strong>Sender Email:</strong> ${email}</p>
               <p><strong>Message:</strong></p>
               <p>${message.replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      return NextResponse.json({ error: err.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
