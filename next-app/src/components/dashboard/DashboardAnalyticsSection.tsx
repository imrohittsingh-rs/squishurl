"use client";

import { FaArrowPointer } from "react-icons/fa6";
import { SiSimpleanalytics } from "react-icons/si";
import { PiLinkLight } from "react-icons/pi";
import { HiOutlineCursorClick } from "react-icons/hi";
import Button from "@/components/ui/button";
import type { ShortUrlItem } from "@/types/url";

type DashboardAnalyticsSectionProps = {
  urls: ShortUrlItem[];
  baseUrl: string;
  totalLinks: number;
  totalClicks: number;
  averageClicks: string;
  mostPopular?: ShortUrlItem;
  onViewAnalytics: (url: ShortUrlItem) => void;
};

export default function DashboardAnalyticsSection({
  urls,
  baseUrl,
  totalLinks,
  totalClicks,
  averageClicks,
  mostPopular,
  onViewAnalytics,
}: DashboardAnalyticsSectionProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-medium text-gray-950 tracking-tight">
          Analytics
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Monitor link click performance and inspect visit history.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200/80 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase font-medium text-gray-400 tracking-wider">
              Total Links
            </span>
            <span className="block text-2xl font-medium text-gray-950 mt-1 font-mono">
              {totalLinks}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-blue-600 bg-blue-50 py-1 px-2.5 rounded-lg w-max">
            <PiLinkLight size={12} /> Tracked
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200/80 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase font-medium text-gray-400 tracking-wider">
              Total Clicks
            </span>
            <span className="block text-2xl font-medium text-gray-950 mt-1 font-mono">
              {totalClicks}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 bg-emerald-50 py-1 px-2.5 rounded-lg w-max">
            <HiOutlineCursorClick size={12} /> Visits
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200/80 flex flex-col justify-between">
          <div>
            <span className="text-[11px] uppercase font-medium text-gray-400 tracking-wider">
              Avg Clicks / Link
            </span>
            <span className="block text-2xl font-medium text-gray-950 mt-1 font-mono">
              {averageClicks}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-gray-700 bg-gray-100 py-1 px-2.5 rounded-lg w-max">
            <SiSimpleanalytics size={10} /> Engagement
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200/80 flex flex-col justify-between">
          <div className="min-w-0">
            <span className="text-[11px] uppercase font-medium text-gray-400 tracking-wider">
              Most Popular
            </span>
            <span className="block text-sm font-medium text-gray-950 mt-2 truncate">
              {mostPopular
                ? `${baseUrl.replace(/^https?:\/\//, "")}/${mostPopular.shortId}`
                : "None"}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-amber-700 bg-amber-50 py-1 px-2.5 rounded-lg w-max">
            <FaArrowPointer size={10} />{" "}
            {mostPopular?.visitedHistory?.length || 0} Clicks
          </div>
        </div>
      </div>

      <div className="border border-gray-200/80 rounded-2xl bg-white overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-medium text-gray-950">
            Link Breakdown
          </h2>
          <span className="text-xs text-gray-400">{urls.length} links</span>
        </div>

        {urls.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-400">
            Create a link first to view click analytics.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {urls.map((url) => (
              <div
                key={url._id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-950 truncate">
                    {baseUrl.replace(/^https?:\/\//, "")}/{url.shortId}
                  </p>
                  <p className="text-xs text-gray-400 truncate mt-0.5">
                    {url.redirectUrl}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono font-medium text-gray-600 bg-gray-50 border border-gray-200/80 px-2.5 py-1 rounded-lg">
                    {url.visitedHistory?.length || 0} clicks
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => onViewAnalytics(url)}
                    className="rounded-lg text-xs"
                  >
                    <SiSimpleanalytics size={11} />
                    Inspect
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
