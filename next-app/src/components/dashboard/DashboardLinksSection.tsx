"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaPlus, FaSliders } from "react-icons/fa6";
import { PiLinkLight } from "react-icons/pi";
import { FiSearch } from "react-icons/fi";
import Button from "@/components/ui/button";
import UrlCard from "@/components/urls/UrlCard";
import Loader from "@/components/ui/Loader";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import type { DashboardUser, ShortUrlItem } from "@/types/url";

export type SortOption = "newest" | "oldest" | "clicks_desc" | "clicks_asc";

type DashboardLinksSectionProps = {
  user: DashboardUser;
  urls: ShortUrlItem[];
  loading: boolean;
  baseUrl: string;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  onOpenCreate: () => void;
  onDelete: (id: string) => Promise<void>;
  onUpdate: (id: string, newUrl: string) => Promise<void>;
  onViewAnalytics: (url: ShortUrlItem) => void;
};

const PAGE_SIZE = 6;

export default function DashboardLinksSection({
  user,
  urls,
  loading,
  baseUrl,
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  onOpenCreate,
  onDelete,
  onUpdate,
  onViewAnalytics,
}: DashboardLinksSectionProps) {
  const [page, setPage] = useState(1);
  const [displayOpen, setDisplayOpen] = useState(false);
  const displayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!displayOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        displayRef.current &&
        !displayRef.current.contains(event.target as Node)
      ) {
        setDisplayOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDisplayOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [displayOpen]);

  const totalCount = urls.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleUrls = urls.slice(startIndex, startIndex + PAGE_SIZE);

  const rangeStart = totalCount === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, totalCount);

  return (
    <div className="flex flex-col flex-1 min-w-0 justify-between">
      <div className="min-w-0">
        <div className="mb-6">
          <h1 className="text-xl font-medium text-gray-950 tracking-tight">
            Links
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <FiSearch size={14} />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setPage(1);
                }}
                placeholder="Search links..."
                aria-label="Search links"
                className="w-full bg-white text-gray-900 border border-gray-200/85 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-gray-950 placeholder:text-gray-400 transition-colors"
              />
            </div>

            <div ref={displayRef} className="relative">
              <button
                type="button"
                onClick={() => setDisplayOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200/85 rounded-xl px-3.5 py-2 text-xs font-medium shadow-2xs transition-colors cursor-pointer"
              >
                <FaSliders size={12} className="text-gray-500" />
                Display
              </button>

              <AnimatePresence>
                {displayOpen && (
                  <motion.div
                    {...DROPDOWN_PANEL_MOTION}
                    className="absolute left-0 mt-2 w-48 bg-white border border-gray-200/85 rounded-xl shadow-lg p-1.5 z-20 overflow-hidden"
                  >
                    {[
                      { value: "newest", label: "Date: Newest" },
                      { value: "oldest", label: "Date: Oldest" },
                      { value: "clicks_desc", label: "Clicks: High to Low" },
                      { value: "clicks_asc", label: "Clicks: Low to High" },
                    ].map((opt, idx) => (
                      <motion.button
                        key={opt.value}
                        type="button"
                        {...dropdownItemMotion(idx)}
                        onClick={() => {
                          onSortChange(opt.value as SortOption);
                          setPage(1);
                          setDisplayOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                          sortBy === opt.value
                            ? "bg-gray-100 text-gray-950 font-medium"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-950"
                        }`}
                      >
                        {opt.label}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={onOpenCreate}
              className="rounded-xl"
            >
              <FaPlus size={11} />
              Create Link
            </Button>
          </div>
        </div>

        <div className="border border-gray-200/80 rounded-2xl p-4 sm:p-5 bg-white min-h-[420px] flex flex-col min-w-0">
          {loading ? (
            <Loader />
          ) : visibleUrls.length > 0 ? (
            <div className="flex flex-col gap-3">
              {visibleUrls.map((url) => (
                <UrlCard
                  key={url._id}
                  user={user}
                  url={url}
                  baseUrl={baseUrl}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                  onViewAnalytics={onViewAnalytics}
                />
              ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
              <div className="w-11 h-11 rounded-xl bg-gray-50 border border-gray-200/70 flex items-center justify-center text-gray-700 mb-3.5">
                <PiLinkLight size={20} />
              </div>
              <p className="text-sm font-medium text-gray-950">
                No links found
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {searchTerm
                  ? "No matches found for your search query."
                  : "You haven't created any links yet."}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <div className="bg-white border border-gray-200/80 rounded-xl px-4 py-2 flex items-center justify-between gap-6 shadow-2xs w-full max-w-md text-xs">
          <span className="text-gray-500 font-medium">
            {rangeStart}-{rangeEnd} of {totalCount} links
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
