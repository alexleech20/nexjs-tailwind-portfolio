import { NextResponse } from "next/server";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    // TODO: This needs built upon, better error validation and unit test.
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const honeypot = String(body.website ?? "");

  if (honeypot) return NextResponse.json({ ok: true });

  if (!name || !emailRegex.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  // TODO: send the message somewhere real, e.g. Resend, Postmark, SendGrid, or a webhook into Slack/Discord. For now it is only logged on the server.
  console.log("[contact]", { name, email, message });

  return NextResponse.json({ ok: true });
}
