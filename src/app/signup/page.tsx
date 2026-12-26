import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/dbConnect";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false;

export const metadata: Metadata = {
  title: "Sign Up - SquishURL",
};

export default async function SignupPage() {
  await connectToDatabase();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }
  return <AuthForm mode="signup" />;
}
