import { NextResponse } from "next/server";
import { addSubscriber, normalizeEmail } from "@/lib/server/subscribers";
import { getClientIp, rateLimit } from "@/lib/server/rate-limit";

// Five tries per IP per ten minutes. In memory, so it resets per server instance.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: Request) {
  const { allowed, retryAfter } = rateLimit(`subscribe:${getClientIp(request)}`, LIMIT, WINDOW_MS);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many tries. Give it a few minutes." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  const body = await request.json().catch(() => null);
  const email = normalizeEmail(body?.email);
  if (!email) {
    return NextResponse.json(
      { error: "That email doesn't look right. Check it and try again." },
      { status: 400 }
    );
  }

  try {
    // Same 200 for new and duplicate, so the response never says who is on the list
    await addSubscriber(email, "site");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("subscribe failed", error);
    return NextResponse.json(
      { error: "That didn't go through. Try again in a minute." },
      { status: 500 }
    );
  }
}
