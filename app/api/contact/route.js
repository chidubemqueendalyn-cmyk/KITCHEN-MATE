import { NextResponse } from "next/server";
export async function POST(req) {
  try {
    const { name, email, message, website } = await req.json();
    if (website) return NextResponse.json({ ok: true }); // honeypot
    if (!name || name.length < 2 || !/^\S+@\S+\.\S+$/.test(email || "") || !message || message.length < 10)
      return NextResponse.json({ error: "Please fill in all fields with valid details." }, { status: 400 });
    // TODO: connect an email provider here (Resend, SendGrid, Nodemailer...).
    console.log("Contact message:", { name, email, message: message.slice(0, 500) });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
