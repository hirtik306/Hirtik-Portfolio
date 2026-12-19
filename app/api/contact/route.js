import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!supabaseAdmin && !resend) {
      // Neither configured yet — let the frontend know so it can fall back to mailto.
      return NextResponse.json(
        { ok: false, error: "not_configured" },
        { status: 200 }
      );
    }

    let saved = false;
    let emailed = false;

    // 1. Save to Supabase (if configured)
    if (supabaseAdmin) {
      const { error } = await supabaseAdmin
        .from("messages")
        .insert([{ name, email, message }]);
      if (error) {
        console.error("Supabase insert error:", error.message);
      } else {
        saved = true;
      }
    }

    // 2. Send email notification via Resend (if configured)
    if (resend) {
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

      const { error: sendError } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [process.env.NOTIFY_EMAIL || "hirtikkumar001288@gmail.com"],
        reply_to: email,
        subject: `New portfolio message from ${name}`,
        html: `
          <h2>New contact form message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
      });
      if (sendError) {
        console.error("Resend send error:", sendError);
      } else {
        emailed = true;
      }
    }

    if (!saved && !emailed) {
      return NextResponse.json(
        { ok: false, error: "Message could not be delivered. Please email directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
