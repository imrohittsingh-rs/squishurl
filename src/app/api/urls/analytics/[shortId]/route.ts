import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase, db } from "@/lib/dbConnect";

export async function GET(
  _req: Request,
  context: { params: Promise<{ shortId: string }> }
) {
  await connectToDatabase();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { shortId } = await context.params;
  const entry = await db.collection("urls").findOne({ shortId });

  if (!entry) {
    return NextResponse.json({ message: "URL not found" }, { status: 404 });
  }

  if (!entry.createdBy || entry.createdBy !== session.user.id) {
    return NextResponse.json(
      { message: "You are not authorized to view analytics for this URL" },
      { status: 403 }
    );
  }

  const visitedHistory = Array.isArray(entry.visitedHistory)
    ? entry.visitedHistory
    : [];

  return NextResponse.json({
    data: {
      totalClicks: visitedHistory.length,
      visitedHistory,
    },
  });
}
