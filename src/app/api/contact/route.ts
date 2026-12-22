import { site } from "@/data/site";
import { readContactFields, validateContact } from "@/lib/contact";

/** Receives the contact form and sends it to your inbox through Resend (resend.com). */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) {
    return Response.json({ message: "The form data could not be read." }, { status: 400 });
  }
  const source = body as Record<string, unknown>;

  // Hidden field that people never see. Only spam bots fill it in.
  if (source.website) return Response.json({ ok: true });

  const fields = readContactFields(source);
  const errors = validateContact(fields);
  if (Object.keys(errors).length > 0) {
    return Response.json({ message: "Check the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ message: "The email service is not set up yet." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL ?? site.email,
        reply_to: fields.email,
        subject: `Portfolio: ${fields.subject}`,
        text: `${fields.message}\n\nFrom: ${fields.name} <${fields.email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form:", error);
    return Response.json({ message: "The message could not be sent." }, { status: 502 });
  }
}
