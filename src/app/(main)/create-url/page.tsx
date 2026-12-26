import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/dbConnect";
import CreateUrlForm from "@/components/urls/CreateUrlForm";

export const instant = false;

export const metadata: Metadata = {
  title: "Create Link - SquishURL",
};

export default async function CreateUrlPage() {
  await connectToDatabase();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <CreateUrlForm
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        createdAt: session.user.createdAt,
      }}
    />
  );
}
