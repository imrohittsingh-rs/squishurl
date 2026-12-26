"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaGithub,
  FaGlobe,
  FaPen,
  FaTrash,
} from "react-icons/fa6";
import { PiLinkLight } from "react-icons/pi";
import { SiSimpleanalytics } from "react-icons/si";
import { FiCopy } from "react-icons/fi";
import { BsArrowReturnRight } from "react-icons/bs";
import { HiOutlineCursorClick } from "react-icons/hi";
import Button from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import FeatureCard from "@/components/features/FeatureCard";
import AnalyticsPreviewChart from "@/components/features/AnalyticsPreviewChart";
import QRFeaturePreview from "@/components/features/QRFeaturePreview";

const CORE_FEATURES = [
  {
    title: "Link Shortening",
    description: "Create short, memorable links for easy sharing.",
  },
  {
    title: "Geo Insights",
    description:
      "Country, city, and browser breakdown across every link.",
  },
  {
    title: "QR Codes",
    description:
      "Generate, customize, and download on-brand QR codes for every short link.",
  },
  {
    title: "Manage Links Easily",
    description:
      "Update destination URLs, delete links, and monitor analytics.",
  },
] as const;

const MANAGEMENT_ACTIONS = [
  {
    label: "Edit Links",
    desc: "Update destination URL anytime",
    icon: <FaPen className="text-blue-500" size={10} />,
    bg: "bg-blue-50",
  },
  {
    label: "Delete Links",
    desc: "Permanently remove links",
    icon: <FaTrash className="text-red-500" size={10} />,
    bg: "bg-red-50",
  },
  {
    label: "Copy Link",
    desc: "One-click copy to clipboard",
    icon: <FaCopy className="text-zinc-600" size={10} />,
    bg: "bg-zinc-100",
  },
  {
    label: "View Analytics",
    desc: "Track total clicks and referrers",
    icon: <SiSimpleanalytics className="text-emerald-500" size={10} />,
    bg: "bg-emerald-50",
  },
] as const;

const INITIAL_LINKS = [
  {
    short: "squishurl.in/",
    long: "squishurl.in",
    clicks: 1269,
    icon: <PiLinkLight className="text-gray-700" size={14} />,
  },
  {
    short: "squishurl.in/git",
    long: "github.com/imrohittsingh-rs/shortly",
    clicks: 869,
    icon: <FaGithub className="text-gray-800" size={13} />,
  },
  {
    short: "squishurl.in/resume",
    long: "imrohittsingh.vercel.app",
    clicks: 613,
    icon: <FaGlobe className="text-gray-700" size={12} />,
  },
];

type FeaturesClientProps = {
  embedded?: boolean;
};

export default function FeaturesClient({
  embedded = false,
}: FeaturesClientProps) {
  const { data: session } = authClient.useSession();
  const user = session?.user;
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
        {/* Cell 1: Link Shortening */}
        <FeatureCard
          {...CORE_FEATURES[0]}
          className="border-b border-gray-200/80 md:border-r"
        >
          <div className="bg-gray-50/70 border border-gray-200/60 rounded-2xl p-4 flex flex-col gap-2.5 w-full">
            {INITIAL_LINKS.map((link) => (
              <div
                key={link.short}
                className="w-full text-left bg-white border border-gray-200/70 p-2.5 rounded-xl flex items-center justify-between gap-4 shadow-2xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gray-100 border border-gray-200/70 flex items-center justify-center shrink-0">
                    {link.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-gray-900 flex items-center gap-1 min-w-0">
                      <span className="truncate">{link.short}</span>
                      <FiCopy className="text-xs ml-2 shrink-0 text-gray-400" />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <BsArrowReturnRight
                        className="text-gray-600 shrink-0"
                        size={10}
                      />
                      <span className="truncate max-w-[140px] sm:max-w-[190px]">
                        {link.long}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-gray-50 text-gray-600 flex items-center gap-1 shrink-0 border border-gray-200/70 font-mono">
                  <HiOutlineCursorClick
                    className="text-blue-500 shrink-0"
                    size={14}
                  />
                  {link.clicks >= 1000
                    ? `${(link.clicks / 1000).toFixed(1)}k`
                    : link.clicks}
                </span>
              </div>
            ))}
          </div>
        </FeatureCard>

        {/* Cell 2: Geo Insights */}
        <FeatureCard
          {...CORE_FEATURES[1]}
          className="border-b border-gray-200/80"
        >
          <div className="w-full flex items-center justify-center">
            <Image
              src="/geo-insights.svg"
              alt="Country, city, and browser breakdown cards"
              width={560}
              height={426}
              className="w-full max-w-[440px] h-auto select-none pointer-events-none"
            />
          </div>
        </FeatureCard>

        {/* Cell 3: QR Codes */}
        <FeatureCard
          {...CORE_FEATURES[2]}
          className="border-b md:border-b-0 border-gray-200/80 md:border-r"
        >
          <QRFeaturePreview />
        </FeatureCard>

        {/* Cell 4: Manage Links Easily */}
        <FeatureCard {...CORE_FEATURES[3]}>
          <div className="bg-gray-50/70 border border-gray-200/60 rounded-2xl p-4 flex flex-col gap-2 w-full">
            {MANAGEMENT_ACTIONS.map((action) => (
              <div
                key={action.label}
                className="flex items-center justify-between bg-white border border-gray-200/70 p-2.5 rounded-xl shadow-2xs hover:bg-gray-50/70 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-6 h-6 rounded-lg ${action.bg} flex items-center justify-center shrink-0`}
                  >
                    {action.icon}
                  </div>
                  <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                    <span className="text-sm text-gray-900 font-medium sm:w-[112px] sm:shrink-0 text-left">
                      {action.label}
                    </span>
                    <span className="text-xs text-gray-400 truncate">
                      {action.desc}
                    </span>
                  </div>
                </div>

                <div className="w-4 h-4 rounded-full bg-emerald-50 border border-emerald-200/70 flex items-center justify-center shrink-0">
                  <FaCheck className="text-emerald-600" size={8} />
                </div>
              </div>
            ))}
          </div>
        </FeatureCard>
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
              href={user ? "/create-url" : "/signup"}
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
            >
              {user ? "Create Your Own Link" : "Get Started for Free"}
              <FaArrowRight size={13} />
            </Button>
            <Button
              href={user ? "/dashboard" : "/login"}
              variant="secondary"
              size="md"
              className="w-full sm:w-auto"
            >
              {user ? "Dashboard" : "Log In"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
