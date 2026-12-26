"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FiCalendar,
  FiChevronDown,
  FiDownload,
  FiMoreVertical,
  FiRotateCcw,
  FiX,
} from "react-icons/fi";
import AnalyticsFilterMenu from "@/components/dashboard/analytics/AnalyticsFilterMenu";
import {
  FILTER_LABELS,
  stripProtocol,
  type AnalyticsFilters,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import { getFilterOptionIcon } from "@/components/dashboard/analytics/analyticsIcons";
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
  visitsInRange: FlattenedVisit[];
  cleanBase: string;
  filters: AnalyticsFilters;
  onSetFilter: (key: FilterKey, value?: string) => void;
  timeRange: TimeRange;
  onSelectTimeRange: (range: TimeRange) => void;
  onExportCsv: () => void;
  onResetFilters: () => void;
};

export default function AnalyticsToolbar({
  urls,
  visitsInRange,
  cleanBase,
  filters,
  onSetFilter,
  timeRange,
  onSelectTimeRange,
  onExportCsv,
  onResetFilters,
}: AnalyticsToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const rangeRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rangeOpen && !moreOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rangeOpen && rangeRef.current && !rangeRef.current.contains(target)) {
        setRangeOpen(false);
      }
      if (moreOpen && moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setRangeOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [rangeOpen, moreOpen]);

  const activeRangeLabel =
    TIME_RANGE_OPTIONS.find((opt) => opt.value === timeRange)?.label ||
    "All time";

  const activeFilterEntries = (
    Object.entries(filters) as Array<[FilterKey, string | undefined]>
  ).filter((entry): entry is [FilterKey, string] => Boolean(entry[1]));

  const formatFilterValue = (key: FilterKey, value: string): string => {
    if (key === "link") {
      const matched = urls.find((u) => u._id === value);
      return matched ? `${cleanBase}/${matched.shortId}` : value;
    }
    if (key === "destination") {
      return stripProtocol(value);
    }
    return value;
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <AnalyticsFilterMenu
          open={filterOpen}
          onOpenChange={(nextOpen) => {
            setFilterOpen(nextOpen);
            if (nextOpen) {
              setRangeOpen(false);
              setMoreOpen(false);
            }
          }}
          urls={urls}
          visits={visitsInRange}
          cleanBase={cleanBase}
          filters={filters}
          onSetFilter={onSetFilter}
        />

        <div className="flex items-center gap-2">
          <div ref={rangeRef} className="relative">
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
              <FiChevronDown
                size={13}
                className={`text-gray-400 transition-transform ${
                  rangeOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {rangeOpen && (
                <motion.div
                  {...DROPDOWN_PANEL_MOTION}
                  className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200/90 rounded-xl shadow-lg p-1.5 z-30 overflow-hidden"
                >
                  {TIME_RANGE_OPTIONS.map((opt, idx) => (
                    <motion.button
                      key={opt.value}
                      type="button"
                      {...dropdownItemMotion(idx)}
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
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div ref={moreRef} className="relative">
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

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  {...DROPDOWN_PANEL_MOTION}
                  className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200/90 rounded-xl shadow-lg p-1.5 z-30 overflow-hidden"
                >
                  <motion.button
                    type="button"
                    {...dropdownItemMotion(0)}
                    onClick={() => {
                      onExportCsv();
                      setMoreOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                  >
                    <FiDownload size={12} />
                    Export CSV
                  </motion.button>
                  <motion.button
                    type="button"
                    {...dropdownItemMotion(1)}
                    onClick={() => {
                      onResetFilters();
                      setMoreOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
                  >
                    <FiRotateCcw size={12} />
                    Reset Filters
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {activeFilterEntries.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {activeFilterEntries.map(([key, value]) => (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 bg-white border border-gray-200/90 rounded-lg px-2.5 py-1 text-xs text-gray-700 shadow-2xs"
            >
              <span className="text-gray-400">{FILTER_LABELS[key]}:</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-gray-900 max-w-[180px] min-w-0">
                {getFilterOptionIcon(key, value)}
                <span className="truncate">
                  {formatFilterValue(key, value)}
                </span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${FILTER_LABELS[key]} filter`}
                onClick={() => onSetFilter(key, undefined)}
                className="text-gray-400 hover:text-gray-800 cursor-pointer"
              >
                <FiX size={12} />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs text-gray-500 hover:text-gray-900 px-1.5 py-1 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
