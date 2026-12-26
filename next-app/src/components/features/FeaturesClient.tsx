"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaArrowRight } from "react-icons/fa6";
import Button from "@/components/ui/button";
import FeatureCard from "@/components/features/FeatureCard";
import AnalyticsPreviewChart from "@/components/features/AnalyticsPreviewChart";

const CORE_FEATURES = [
  {
    title: "Link Shortening",
    description: "Create short, memorable links for easy sharing.",
    image: "/images/link-shortening.svg",
    alt: "Shortened links with click counts",
    width: 560,
    height: 400,
    className: "border-b border-gray-200/80 md:border-r",
  },
  {
    title: "Geo Insights",
    description: "Country, city, and browser breakdown across every link.",
    image: "/images/geo-insights.svg",
    alt: "Country, city, and browser breakdown cards",
    width: 560,
    height: 426,
    className: "border-b border-gray-200/80",
  },
  {
    title: "QR Codes",
    description:
      "Generate, customize, and download on-brand QR codes for every short link.",
    image: "/images/qr-codes.svg",
    alt: "QR code design preview with color swatches and logo toggle",
    width: 560,
    height: 400,
    className: "border-b md:border-b-0 border-gray-200/80 md:border-r",
  },
  {
    title: "Manage Links Easily",
    description:
      "Update destination URLs, delete links, and monitor analytics.",
    image: "/images/manage-links.svg",
    alt: "Edit, delete, copy, and analytics link management actions",
    width: 560,
    height: 400,
    className: "",
  },
] as const;

type FeaturesClientProps = {
  embedded?: boolean;
};

export default function FeaturesClient({
  embedded = false,
}: FeaturesClientProps) {
  const HeadingTag = embedded ? "h2" : "h1";

  return (
    <div
      id={embedded ? "features" : undefined}
      className={
        embedded
          ? "scroll-mt-20 max-w-6xl mx-auto px-2 sm:px-4 pt-16 sm:pt-20 pb-8"
          : "max-w-6xl mx-auto px-4 sm:px-6 pb-20"
      }
    >
      <div className="text-center pt-6 pb-14 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <HeadingTag className="text-3xl sm:text-4xl md:text-[2.75rem] font-medium text-gray-950 tracking-tight leading-[1.15] mb-4">
            More than just a URL shortener
          </HeadingTag>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="text-gray-600 text-sm sm:text-base md:text-[17px] max-w-xl mx-auto mb-7 font-normal leading-relaxed"
        >
          Create short links, edit destinations, monitor clicks, and manage
          everything from one dashboard.
        </motion.p>
      </div>

      {/* 2x2 Architectural Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border border-gray-200/80 rounded-2xl overflow-hidden bg-white">
        {CORE_FEATURES.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
            className={feature.className}
          >
            <div className="w-full flex items-center justify-center">
              <Image
                src={feature.image}
                alt={feature.alt}
                width={feature.width}
                height={feature.height}
                className="w-full max-w-[440px] h-auto select-none pointer-events-none"
              />
            </div>
          </FeatureCard>
        ))}
      </div>

      {embedded && <AnalyticsPreviewChart />}

      {/* Bottom CTA */}
      <div className="mt-16 text-center bg-white border border-gray-200/80 p-8 md:p-12 rounded-2xl">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl md:text-3xl font-medium text-gray-950 tracking-tight mb-3">
            Ready to shorten your first URL?
          </h2>
          <p className="text-gray-500 text-sm md:text-base mb-8">
            Create an account for unlimited links, <br />
            or try SquishURL instantly as a guest.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button
              href="/signup"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              Get Started for Free
              <FaArrowRight size={13} />
            </Button>
            <Button
              href="/login"
              variant="secondary"
              size="md"
              className="w-full sm:w-auto"
            >
              Log In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
