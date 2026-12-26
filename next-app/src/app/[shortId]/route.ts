import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/lib/dbConnect";
import { extractGeoFromHeaders } from "@/lib/geo";

export async function GET(
  _req: Request,
  context: { params: Promise<{ shortId: string }> },
) {
  const { shortId } = await context.params;
  const reqHeaders = await headers();
  const now = new Date();

  const forwardedFor = reqHeaders.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    reqHeaders.get("x-real-ip") ||
    undefined;

  const { country, city, continent } = extractGeoFromHeaders(reqHeaders);

  const entry = await db.collection("urls").findOneAndUpdate(
    {
      shortId,
      $or: [{ expiresAt: { $exists: false } }, { expiresAt: { $gt: now } }],
    },
    {
      $push: {
        visitedHistory: {
          timestamp: now,
          ip,
          userAgent: reqHeaders.get("user-agent") || undefined,
          referer: reqHeaders.get("referer") || undefined,
          ...(country ? { country } : {}),
          ...(city ? { city } : {}),
          ...(continent ? { continent } : {}),
        },
      } as never,
    },
    { returnDocument: "after" },
  );

  if (!entry?.redirectUrl || typeof entry.redirectUrl !== "string") {
    return NextResponse.json({ message: "URL not found" }, { status: 404 });
  }

  return NextResponse.redirect(entry.redirectUrl, 302);
}
