"use client";

import { useState } from "react";
import {
  FiCalendar,
  FiChevronDown,
  FiDownload,
  FiFilter,
  FiMoreVertical,
  FiRotateCcw,
} from "react-icons/fi";
import type { ShortUrlItem } from "@/types/url";

export type TimeRange = "24h" | "7d" | "30d" | "all";

export const TIME_RANGE_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "all", label: "All time" },
];

type AnalyticsToolbarProps = {
  urls: ShortUrlItem[];
  cleanBase: string;
  selectedLinkId: string;
  onSelectLink: (id: string) => void;
  timeRange: TimeRange;
  onSelectTimeRange: (range: TimeRange) => void;
  onExportCsv: () => void;
  onResetFilters: () => void;
};

export default function AnalyticsToolbar({
  urls,
  cleanBase,
  selectedLinkId,
  onSelectLink,
  timeRange,
  onSelectTimeRange,
  onExportCsv,
  onResetFilters,
}: AnalyticsToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const selectedLinkObj = urls.find((u) => u._id === selectedLinkId);
  const activeRangeLabel =
    TIME_RANGE_OPTIONS.find((opt) => opt.value === timeRange)?.label ||
    "All time";

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setFilterOpen((p) => !p);
            setRangeOpen(false);
            setMoreOpen(false);
          }}
          className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200/90 rounded-lg px-3 py-1.5 text-xs font-medium shadow-2xs transition-colors cursor-pointer"
        >
          <FiFilter size={12} className="text-gray-500" />
          <span>
            {selectedLinkObj ? `/${selectedLinkObj.shortId}` : "Filter"}
          </span>
          <FiChevronDown size={13} className="text-gray-400" />
        </button>

        {filterOpen && (
          <div className="absolute left-0 mt-1.5 w-60 bg-white border border-gray-200/90 rounded-xl shadow-lg p-1.5 z-30 max-h-64 overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                onSelectLink("all");
                setFilterOpen(false);
              }}
              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                selectedLinkId === "all"
                  ? "bg-gray-100 text-gray-950 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              All Links ({urls.length})
            </button>
            {urls.map((u) => (
              <button
                key={u._id}
                type="button"
                onClick={() => {
                  onSelectLink(u._id);
                  setFilterOpen(false);
                }}
                className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                  selectedLinkId === u._id
                    ? "bg-gray-100 text-gray-950 font-medium"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="truncate">
                  {cleanBase}/{u.shortId}
                </span>
                <span className="font-mono text-[11px] text-gray-400 shrink-0">
                  {u.visitedHistory?.length || 0}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setRangeOpen((p) => !p);
              setFilterOpen(false);
              setMoreOpen(false);
            }}
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200/90 rounded-lg px-3 py-1.5 text-xs font-medium shadow-2xs transition-colors cursor-pointer"
          >
            <FiCalendar size={12} className="text-gray-500" />
            <span>{activeRangeLabel}</span>
            <FiChevronDown size={13} className="text-gray-400" />
          </button>

          {rangeOpen && (
            <div className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200/90 rounded-xl shadow-lg p-1.5 z-30">
              {TIME_RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onSelectTimeRange(opt.value);
                    setRangeOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                    timeRange === opt.value
                      ? "bg-gray-100 text-gray-950 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Analytics options"
            onClick={() => {
              setMoreOpen((p) => !p);
              setFilterOpen(false);
              setRangeOpen(false);
            }}
            className="inline-flex items-center justify-center w-8 h-8 bg-white hover:bg-gray-50 text-gray-600 border border-gray-200/90 rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <FiMoreVertical size={13} />
          </button>

          {moreOpen && (
            <div className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200/90 rounded-xl shadow-lg p-1.5 z-30">
              <button
                type="button"
                onClick={() => {
                  onExportCsv();
                  setMoreOpen(false);
                }}
                className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
              >
                <FiDownload size={12} />
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetFilters();
                  setMoreOpen(false);
                }}
                className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
              >
                <FiRotateCcw size={12} />
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
