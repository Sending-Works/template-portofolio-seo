export async function POST(req: Request) {
  try {
    const body = await req.json();
    // TODO: Integrasi email provider (Resend/Mailgun) atau Formspree
    console.log("Contact message:", body);
    return Response.json({ ok: true });
  } catch (e) {
    // Hindari unused var: log error untuk debugging
    console.error("Contact API error:", e);
    return new Response("Bad Request", { status: 400 });
  }
}