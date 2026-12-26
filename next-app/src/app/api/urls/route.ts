import { randomBytes } from "crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/dbConnect";

const GUEST_LINK_EXPIRY_MS = 15 * 60 * 1000;

function normalizeHttpUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const docs = await db
    .collection("urls")
    .find({ createdBy: session.user.id })
    .sort({ createdAt: -1 })
    .toArray();

  const data = docs.map((doc) => ({
    ...doc,
    _id: doc._id.toString(),
  }));

  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const redirectUrl = normalizeHttpUrl(body?.url);

  if (!redirectUrl) {
    return NextResponse.json(
      { message: "Please provide a valid http/https URL" },
      { status: 400 },
    );
  }

  const reqHeaders = await headers();
  const session = await auth.api.getSession({
    headers: reqHeaders,
  });

  const shortId = randomBytes(6).toString("base64url").slice(0, 8);
  const now = new Date();

  const doc: Record<string, unknown> = {
    shortId,
    redirectUrl,
    visitedHistory: [],
    createdAt: now,
    updatedAt: now,
  };

  if (session?.user) {
    doc.createdBy = session.user.id;
  } else {
    const forwardedFor = reqHeaders.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      reqHeaders.get("x-real-ip") ||
      "unknown";

    const existingGuest = await db.collection("urls").findOne({
      createdByIp: clientIp,
      expiresAt: { $gt: now },
    });

    if (existingGuest) {
      return NextResponse.json(
        { message: "Guest users can only create one active URL." },
        { status: 400 },
      );
    }

    doc.createdByIp = clientIp;
    doc.expiresAt = new Date(now.getTime() + GUEST_LINK_EXPIRY_MS);
  }

  const inserted = await db.collection("urls").insertOne(doc);

  return NextResponse.json(
    {
      data: {
        ...doc,
        _id: inserted.insertedId.toString(),
      },
    },
    { status: 201 },
  );
}
