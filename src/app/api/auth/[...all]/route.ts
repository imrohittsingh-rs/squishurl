import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/dbConnect";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export async function GET(req: Request) {
  await connectToDatabase();
  return handler.GET(req);
}

export async function POST(req: Request) {
  await connectToDatabase();
  return handler.POST(req);
}
