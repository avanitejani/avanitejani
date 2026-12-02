import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

function limited(ip) {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_HITS) {
        hits.set(ip, recent);
        return true;
    }
    recent.push(now);
    hits.set(ip, recent);
    return false;
}

const escapeHtml = (s) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export async function POST(req) {
    try {
        const body = await req.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim();
        const message = String(body.message || "").trim();

        if (body.website) return NextResponse.json({ ok: true }); // honeypot

        if (!name || !email || !message)
            return NextResponse.json({ error: "Please fill in all fields." }, { status: 400 });
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
        if (name.length > 100 || email.length > 200 || message.length > 3000)
            return NextResponse.json({ error: "Message is too long." }, { status: 400 });

        const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
        if (limited(ip))
            return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });

        const apiKey = process.env.RESEND_API_KEY;
        const to = process.env.CONTACT_TO_EMAIL;
        const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
        if (!apiKey || !to) {
            console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
            return NextResponse.json({ error: "Email service is not configured yet." }, { status: 500 });
        }

        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from,
                to: [to],
                reply_to: email,
                subject: `Avani message from ${name}`,
                text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
                html: `<p><b>Name:</b> ${escapeHtml(name)}</p>
                       <p><b>Email:</b> ${escapeHtml(email)}</p>
                       <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
            }),
        });

        if (!res.ok) {
            console.error("Resend error:", res.status, await res.text());
            return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 502 });
        }
        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Contact route error:", err);
        return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
    }
}