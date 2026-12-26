import { ObjectId } from "mongodb";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/dbConnect";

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

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ message: "Invalid link ID" }, { status: 400 });
  }

  const body = await req.json().catch(() => null);
  const redirectUrl = normalizeHttpUrl(body?.url);

  if (!redirectUrl) {
    return NextResponse.json(
      { message: "Please provide a valid URL" },
      { status: 400 },
    );
  }

  const updated = await db
    .collection("urls")
    .findOneAndUpdate(
      { _id: new ObjectId(id), createdBy: session.user.id },
      { $set: { redirectUrl, updatedAt: new Date() } },
      { returnDocument: "after" },
    );

  if (!updated) {
    return NextResponse.json({ message: "URL not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: { ...updated, _id: updated._id.toString() },
  });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json({ message: "Invalid link ID" }, { status: 400 });
  }

  const deleted = await db.collection("urls").findOneAndDelete({
    _id: new ObjectId(id),
    createdBy: session.user.id,
  });

  if (!deleted) {
    return NextResponse.json({ message: "URL not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: { ...deleted, _id: deleted._id.toString() },
  });
}
