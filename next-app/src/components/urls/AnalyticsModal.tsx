"use client";

import { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import toast from "react-hot-toast";
import TooltipBadge from "@/components/ui/TooltipBadge";
import Loader from "@/components/ui/Loader";
import {
  parseBrowserLabel,
  parseRefererLabel,
  stripProtocol,
} from "@/components/dashboard/analytics/analyticsFilters";
import { getFilterOptionIcon } from "@/components/dashboard/analytics/analyticsIcons";
import { getAnalytics } from "@/services/urlService";
import type { ShortUrlItem, VisitEntry } from "@/types/url";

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
              {stripProtocol(baseUrl)}/{url.shortId} &rarr; {url.redirectUrl}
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
                          const sourceLabel = parseRefererLabel(item.referer);
                          const rawBrowser = parseBrowserLabel(item.userAgent);
                          const browserLabel =
                            rawBrowser === "Other" ? "Unknown" : rawBrowser;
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
                                  {getFilterOptionIcon("referrer", sourceLabel)}
                                  <span>{sourceLabel}</span>
                                </div>
                              </td>
                              <td
                                className="px-4 py-2.5 truncate max-w-[160px]"
                                title={item.userAgent}
                              >
                                <div className="flex items-center gap-2">
                                  {getFilterOptionIcon("browser", rawBrowser)}
                                  <span className="font-medium text-gray-900">
                                    {browserLabel}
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
