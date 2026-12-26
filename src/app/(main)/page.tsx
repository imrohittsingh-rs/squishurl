import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/dbConnect";
import Hero from "@/components/ui/Hero";
import FeaturesClient from "@/components/features/FeaturesClient";

export const instant = false;

export default async function Home() {
  await connectToDatabase();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="-mt-8 px-2 sm:px-4 md:px-6 pt-3 pb-10">
      <Hero />
      <FeaturesClient embedded />
    </div>
  );
}
