import type { Metadata } from "next";
import FeaturesClient from "@/components/features/FeaturesClient";

export const metadata: Metadata = {
  title: "Features - SquishURL",
  description:
    "Explore link shortening, click analytics, temporary guest links, and link management in SquishURL.",
};

export default function FeaturesPage() {
  return <FeaturesClient />;
}
