import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";
import { leadApiSchema } from "@/lib/validation";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadApiSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const ip = clientIp(request);
  const limited = rateLimit(ip);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfter) },
      },
    );
  }

  try {
    await sendLeadEmail(data, { ip });
  } catch (err) {
    console.error("[lead]", err);
    return NextResponse.json(
      { error: "Unable to send lead email" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
