import Hero from "@/components/ui/Hero";
import FeaturesClient from "@/components/features/FeaturesClient";

export default function Home() {
  return (
    <div className="-mt-8 px-2 sm:px-4 md:px-6 pt-3 pb-10">
      <Hero />
      <FeaturesClient embedded />
    </div>
  );
}
