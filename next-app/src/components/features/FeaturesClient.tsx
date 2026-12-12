"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  FaArrowRight,
  FaCheck,
  FaChrome,
  FaCopy,
  FaEdge,
  FaGithub,
  FaGlobe,
  FaLinkedin,
  FaPen,
  FaRegClock,
  FaSafari,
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

function Digit({ char }: { char: string }) {
  return (
    <div className="w-4 h-8 overflow-hidden relative flex items-center justify-center font-mono">
      <motion.span
        key={char}
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute text-2xl font-medium text-gray-900"
      >
        {char}
      </motion.span>
    </div>
  );
}

const CORE_FEATURES = [
  {
    title: "Link Shortening",
    description: "Create short, memorable links for easy sharing.",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Track clicks, traffic sources and visit history.",
  },
  {
    title: "Temporary Guest Link",
    description:
      "Guests can create one temporary link that expires automatically.",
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

const INITIAL_VISITS = [
  {
    timeLabel: "02:02 PM",
    source: "GitHub",
    sourceIcon: <FaGithub className="text-gray-700 shrink-0" size={13} />,
    browser: "Chrome",
    browserIcon: <FaChrome className="text-blue-500 shrink-0" size={13} />,
  },
  {
    timeLabel: "01:55 PM",
    source: "LinkedIn",
    sourceIcon: <FaLinkedin className="text-[#0a66c2] shrink-0" size={13} />,
    browser: "Edge",
    browserIcon: <FaEdge className="text-cyan-500 shrink-0" size={13} />,
  },
  {
    timeLabel: "01:10 PM",
    source: "Direct",
    sourceIcon: <FaGlobe className="text-gray-400 shrink-0" size={13} />,
    browser: "Safari",
    browserIcon: <FaSafari className="text-blue-600 shrink-0" size={13} />,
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

  const [liveClicks, setLiveClicks] = useState(369);
  const [visits, setVisits] = useState(INITIAL_VISITS);
  const [timeLeft, setTimeLeft] = useState(899);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveClicks((prev) => prev + 3);
      setVisits((prev) => {
        const rotated = [...prev];
        const last = rotated.pop();
        if (!last) return prev;
        rotated.unshift(last);
        return rotated;
      });
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 899 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${String(s).padStart(2, "0")}s`;
  };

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

        {/* Cell 2: Analytics Dashboard */}
        <FeatureCard
          {...CORE_FEATURES[1]}
          className="border-b border-gray-200/80"
        >
          <div className="bg-gray-50/70 border border-gray-200/60 rounded-2xl p-4 flex flex-col gap-3 w-full">
            <div className="flex justify-between items-start w-full border-b border-gray-200/60 pb-2.5">
              <div className="min-w-0">
                <span className="text-sm font-medium text-gray-900 block">
                  squishurl.in/resume
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                  <BsArrowReturnRight
                    className="text-gray-600 shrink-0"
                    size={10}
                  />
                  <span className="truncate max-w-[180px]">
                    imrohittsingh.vercel.app
                  </span>
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-white border border-gray-200/80 text-gray-600 shrink-0 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                Live
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center min-h-0 w-full">
              <div className="w-full sm:w-24 bg-white border border-gray-200/70 py-2 px-1 rounded-xl text-center shrink-0 flex flex-col justify-center overflow-hidden h-[66px] shadow-2xs">
                <span className="text-[9px] text-gray-400 font-medium uppercase tracking-wider block">
                  Total Clicks
                </span>
                <div className="h-8 overflow-hidden flex items-center justify-center mt-0.5">
                  {String(liveClicks)
                    .split("")
                    .map((char, idx) => (
                      <Digit key={idx} char={char} />
                    ))}
                </div>
              </div>

              <div className="flex-1 bg-white border border-gray-200/70 rounded-xl overflow-hidden min-h-0 w-full">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-gray-50 text-gray-400 font-medium">
                    <tr className="border-b border-gray-200/60">
                      <th className="px-2.5 py-1.5">Time</th>
                      <th className="px-2.5 py-1.5">Source</th>
                      <th className="px-2.5 py-1.5">Browser</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-600 font-medium">
                    {visits.map((visit, index) => (
                      <motion.tr
                        key={visit.source}
                        layout
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 25,
                        }}
                        className={index % 2 ? "" : "bg-gray-50/60"}
                      >
                        <td className="px-2.5 py-2 whitespace-nowrap text-[11px] font-mono">
                          {visit.timeLabel}
                        </td>
                        <td className="px-2.5 py-2 whitespace-nowrap">
                          <span className="flex items-center gap-1.5 text-gray-800 font-medium">
                            {visit.sourceIcon}
                            {visit.source}
                          </span>
                        </td>
                        <td className="px-2.5 py-2 whitespace-nowrap">
                          <span className="flex items-center gap-1.5 text-gray-700">
                            {visit.browserIcon}
                            {visit.browser}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Cell 3: Temporary Guest Link */}
        <FeatureCard
          {...CORE_FEATURES[2]}
          className="border-b md:border-b-0 border-gray-200/80 md:border-r"
        >
          <div className="bg-gray-50/70 border border-gray-200/60 rounded-2xl p-4 flex flex-col gap-3 w-full">
            <div className="flex justify-between items-center w-full border-b border-gray-200/60 pb-2">
              <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                Guest Link
              </span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/70 shrink-0 uppercase tracking-wider">
                Expires Soon
              </span>
            </div>

            <div className="bg-white border border-gray-200/70 rounded-xl p-3.5 shadow-2xs flex flex-col gap-3">
              <div className="min-w-0">
                <span className="text-sm font-medium text-gray-900 block">
                  squishurl.in/guest-abc
                </span>
                <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                  <BsArrowReturnRight
                    className="text-gray-600 shrink-0"
                    size={10}
                  />
                  <span className="truncate max-w-[180px]">
                    guest.vercel.app
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-orange-200/70 bg-orange-50/60 text-xs font-medium text-orange-600 font-mono">
                <FaRegClock className="shrink-0" size={12} />
                <span>Expires in {formatTime(timeLeft)}</span>
              </div>

              <div className="flex gap-2">
                <span className="flex-1 text-center py-1 rounded-lg border border-amber-200/80 bg-amber-50/60 text-amber-700 text-[11px] font-medium uppercase tracking-wider">
                  Guest Only
                </span>
                <span className="flex-1 text-center py-1 rounded-lg border border-emerald-200/80 bg-emerald-50/60 text-emerald-700 text-[11px] font-medium uppercase tracking-wider">
                  1 Active Link
                </span>
              </div>
            </div>
          </div>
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
