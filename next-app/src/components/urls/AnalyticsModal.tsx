"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  FaChrome,
  FaEdge,
  FaFacebook,
  FaFirefoxBrowser,
  FaGithub,
  FaGlobe,
  FaGoogle,
  FaLinkedin,
  FaSafari,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import toast from "react-hot-toast";
import TooltipBadge from "@/components/ui/TooltipBadge";
import Loader from "@/components/ui/Loader";
import { getAnalytics } from "@/services/urlService";
import type { ShortUrlItem, VisitEntry } from "@/types/url";

const sourceMap: Record<string, { label: string; icon: ReactNode }> = {
  "github.com": {
    label: "GitHub",
    icon: <FaGithub className="text-gray-900 shrink-0" size={13} />,
  },
  "linkedin.com": {
    label: "LinkedIn",
    icon: <FaLinkedin className="text-blue-600 shrink-0" size={13} />,
  },
  "x.com": {
    label: "X (Twitter)",
    icon: <FaXTwitter className="text-gray-900 shrink-0" size={13} />,
  },
  "google.com": {
    label: "Google",
    icon: <FaGoogle className="text-yellow-600 shrink-0" size={13} />,
  },
  "facebook.com": {
    label: "Facebook",
    icon: <FaFacebook className="text-blue-700 shrink-0" size={13} />,
  },
  "whatsapp.com": {
    label: "WhatsApp",
    icon: <FaWhatsapp className="text-green-600 shrink-0" size={13} />,
  },
  "web.whatsapp.com": {
    label: "WhatsApp",
    icon: <FaWhatsapp className="text-green-600 shrink-0" size={13} />,
  },
};

const handleReferer = (item: VisitEntry) => {
  if (!item.referer) {
    return {
      label: "Direct",
      icon: <FaGlobe className="text-gray-700 shrink-0" size={13} />,
    };
  }

  try {
    const hostname = new URL(item.referer).hostname
      .replace(/^www\./, "")
      .toLowerCase();

    return (
      sourceMap[hostname] || {
        label: hostname,
        icon: <FaGlobe className="text-gray-700 shrink-0" size={13} />,
      }
    );
  } catch {
    return {
      label: "Unknown",
      icon: <FaGlobe className="text-gray-700 shrink-0" size={13} />,
    };
  }
};

const getBrowser = (userAgent = "") => {
  const lower = userAgent.toLowerCase();

  if (lower.includes("edg")) {
    return {
      label: "Edge",
      icon: <FaEdge className="text-cyan-500 shrink-0" size={13} />,
    };
  }
  if (lower.includes("chrome")) {
    return {
      label: "Chrome",
      icon: <FaChrome className="text-blue-500 shrink-0" size={13} />,
    };
  }
  if (lower.includes("firefox")) {
    return {
      label: "Firefox",
      icon: <FaFirefoxBrowser className="text-orange-500 shrink-0" size={13} />,
    };
  }
  if (lower.includes("safari")) {
    return {
      label: "Safari",
      icon: <FaSafari className="text-blue-600 shrink-0" size={13} />,
    };
  }
  return {
    label: "Unknown",
    icon: <FaGlobe className="text-gray-700 shrink-0" size={13} />,
  };
};

type AnalyticsModalProps = {
  url: ShortUrlItem;
  onClose: () => void;
  baseUrl: string;
};

export default function AnalyticsModal({
  url,
  onClose,
  baseUrl,
}: AnalyticsModalProps) {
  const [history, setHistory] = useState<VisitEntry[]>(
    url.visitedHistory || []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await getAnalytics(url.shortId);
        if (active) {
          setHistory(res.data?.visitedHistory || []);
        }
      } catch {
        toast.error("Failed to load analytics");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchAnalytics();
    return () => {
      active = false;
    };
  }, [url.shortId]);

  const totalClicks = history.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="min-w-0">
            <h3 className="text-lg font-medium text-gray-950">
              Link Analytics
            </h3>
            <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[280px] sm:max-w-md">
              {baseUrl.replace(/^https?:\/\//, "")}/{url.shortId} &rarr;{" "}
              {url.redirectUrl}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="relative group flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <IoIosClose size={22} />
            <TooltipBadge label="Close" position="bottom" align="right" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grow space-y-5">
          {loading ? (
            <Loader size="lg" label="Loading analytics..." className="py-12" />
          ) : history.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-sm">No clicks recorded for this link yet.</p>
            </div>
          ) : (
            <>
              <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl text-center select-none">
                <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                  Total Clicks
                </span>
                <span className="block text-3xl font-medium text-gray-950 mt-1 font-mono">
                  {totalClicks}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-medium text-gray-900 uppercase tracking-wider mb-2">
                  Visits Log
                </h4>
                <div className="border border-gray-100 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto max-h-[300px]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-gray-50 text-gray-500 font-medium sticky top-0 shadow-[0_1px_0_0_rgba(0,0,0,0.05)]">
                        <tr className="border-b border-gray-100">
                          <th className="px-4 py-2.5">Time</th>
                          <th className="px-4 py-2.5">IP Address</th>
                          <th className="px-4 py-2.5">Source</th>
                          <th className="px-4 py-2.5">Browser</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 text-gray-600">
                        {[...history].reverse().map((item, idx) => {
                          const source = handleReferer(item);
                          const browser = getBrowser(item.userAgent);
                          return (
                            <tr
                              key={idx}
                              className="hover:bg-gray-50/50 transition-colors"
                            >
                              <td className="px-4 py-2.5 whitespace-nowrap font-medium">
                                {new Date(item.timestamp).toLocaleString(
                                  "en-IN",
                                  {
                                    dateStyle: "medium",
                                    timeStyle: "short",
                                  }
                                )}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-[11px] whitespace-nowrap font-medium">
                                {item.ip || "N/A"}
                              </td>
                              <td
                                className="px-4 py-2.5 truncate max-w-[120px] font-medium text-gray-900"
                                title={item.referer}
                              >
                                <div className="flex items-center gap-2">
                                  {source.icon}
                                  <span>{source.label}</span>
                                </div>
                              </td>
                              <td
                                className="px-4 py-2.5 truncate max-w-[160px]"
                                title={item.userAgent}
                              >
                                <div className="flex items-center gap-2">
                                  {browser.icon}
                                  <span className="font-medium text-gray-900">
                                    {browser.label}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
