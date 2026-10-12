import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  // honeypot checks (botcheck for Web3Forms, company field)
  // pretend success so bots learn nothing
  if (
    (typeof body.company === "string" && body.company.trim() !== "") ||
    (typeof body.botcheck === "string" && body.botcheck.trim() !== "") ||
    body.botcheck === true
  ) {
    return NextResponse.json({ ok: true, success: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 160);
  const message = String(body.message ?? "").trim().slice(0, 4000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please fill in your name, a valid email, and a short message." },
      { status: 400 }
    );
  }

  const key =
    (typeof body.access_key === "string" && body.access_key.trim() ? body.access_key.trim() : null) ||
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (!key) {
    // no Web3Forms access key configured yet — log so nothing is silently lost in dev
    console.log("[contact] Web3Forms key not configured. Submission:", { name, email, message });
    return NextResponse.json({
      ok: true,
      success: true,
      message: "Development mode: submission logged to server console (WEB3FORMS_ACCESS_KEY not set).",
    });
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: key,
        name,
        email,
        message,
        subject: `New message from ${name} — zeshin.in`,
        from_name: "Zeshin Studio",
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      return NextResponse.json(
        { error: data.message || "Couldn't send right now. Please email us directly." },
        { status: res.status >= 400 ? res.status : 502 }
      );
    }

    return NextResponse.json({ ok: true, success: true, message: data.message });
  } catch (err) {
    console.error("[contact] Web3Forms fetch error:", err);
    return NextResponse.json(
      { error: "Network error sending your message. Please email us directly." },
      { status: 502 }
    );
  }
}

