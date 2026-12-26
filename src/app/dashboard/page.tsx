import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/dbConnect";
import DashboardClient from "@/components/dashboard/DashboardClient";
import type { DashboardTab } from "@/components/dashboard/DashboardSidebar";

export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard - SquishURL",
  description: "Manage your shortened URLs, QR codes, and click analytics.",
};

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  await connectToDatabase();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const { tab } = await searchParams;
  const initialTab: DashboardTab =
    tab === "analytics" || tab === "profile" ? tab : "links";

  return (
    <DashboardClient
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        createdAt: session.user.createdAt,
      }}
      initialTab={initialTab}
    />
  );
}
