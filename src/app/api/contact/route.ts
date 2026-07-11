import { NextResponse, type NextRequest } from "next/server";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || request.headers.get("x-real-ip") || "local";
}

function checkRateLimit(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (bucket.count >= RATE_LIMIT_MAX) {
    return false;
  }

  bucket.count += 1;
  return true;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  const clientKey = getClientKey(request);

  if (!checkRateLimit(clientKey)) {
    return NextResponse.json(
      { message: "Too many attempts. Please wait before sending another message." },
      { status: 429 },
    );
  }

  const formData = await request.formData();
  const honeypot = String(formData.get("website") ?? "");

  if (honeypot) {
    return NextResponse.json({ message: "Message rejected." }, { status: 400 });
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ message: "Please enter a valid name." }, { status: 400 });
  }

  if (!isEmail(email) || email.length > 120) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  if (!type || type.length > 80) {
    return NextResponse.json({ message: "Please select an opportunity type." }, { status: 400 });
  }

  if (message.length < 20 || message.length > 1600) {
    return NextResponse.json(
      { message: "Please write a message between 20 and 1600 characters." },
      { status: 400 },
    );
  }

  if (!process.env.CONTACT_RECEIVER_EMAIL || !process.env.CONTACT_PROVIDER) {
    return NextResponse.json(
      {
        message: "Contact form validated, but delivery is not configured.",
        setup:
          "Set CONTACT_RECEIVER_EMAIL and CONTACT_PROVIDER, then connect your chosen email provider in src/app/api/contact/route.ts.",
      },
      { status: 501 },
    );
  }

  return NextResponse.json({
    message:
      "Message received. Delivery provider integration is ready to be completed securely on the server.",
  });
}
