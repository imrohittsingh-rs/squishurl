import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { connectToDatabase, db } from "@/lib/dbConnect";
import { getClientIp } from "@/lib/request";

export async function GET() {
  await connectToDatabase();
  const reqHeaders = await headers();
  const clientIp = getClientIp(reqHeaders) || "unknown";
  const now = new Date();

  const existing = await db.collection("urls").findOne({
    createdByIp: clientIp,
    expiresAt: { $gt: now },
  });

  if (!existing) {
    return NextResponse.json({ data: null });
  }

  const visitedHistory = Array.isArray(existing.visitedHistory)
    ? existing.visitedHistory
    : [];

  return NextResponse.json({
    data: {
      _id: existing._id.toString(),
      shortId: existing.shortId,
      redirectUrl: existing.redirectUrl,
      clicks: visitedHistory.length,
      expiresAt: existing.expiresAt,
      createdAt: existing.createdAt,
    },
  });
}
