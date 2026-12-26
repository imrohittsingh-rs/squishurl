"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaChrome } from "react-icons/fa";
import {
  FiBox,
  FiCheck,
  FiChevronDown,
  FiChevronRight,
  FiCornerUpRight,
  FiFlag,
  FiLink2,
  FiMap,
  FiMapPin,
  FiSearch,
  FiShare2,
  FiSmartphone,
} from "react-icons/fi";
import { IoFilter } from "react-icons/io5";
import {
  FILTER_LABELS,
  getVisitFilterValue,
  stripProtocol,
  type AnalyticsFilters,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import { getFilterOptionIcon } from "@/components/dashboard/analytics/analyticsIcons";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import type { ShortUrlItem } from "@/types/url";

type CategoryItem = {
  key: FilterKey;
  label: string;
  icon: ReactNode;
  emptyText: string;
};

const FILTER_GROUPS: CategoryItem[][] = [
  [
    {
      key: "link",
      label: "Link",
      icon: <FiLink2 size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No links available yet.",
    },
    {
      key: "destination",
      label: "Destination URL",
      icon: <FiCornerUpRight size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No destination URLs yet.",
    },
  ],
  [
    {
      key: "country",
      label: "Country",
      icon: <FiFlag size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No country data recorded yet.",
    },
    {
      key: "city",
      label: "City",
      icon: <FiMapPin size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No city data recorded yet.",
    },
    {
      key: "continent",
      label: "Continent",
      icon: <FiMap size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No continent data recorded yet.",
    },
  ],
  [
    {
      key: "browser",
      label: "Browser",
      icon: <FaChrome size={14} className="text-gray-600 shrink-0" />,
      emptyText: "No browser data recorded yet.",
    },
    {
      key: "os",
      label: "OS",
      icon: <FiBox size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No OS data recorded yet.",
    },
    {
      key: "device",
      label: "Device",
      icon: <FiSmartphone size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No device data recorded yet.",
    },
  ],
  [
    {
      key: "referrer",
      label: "Referrer",
      icon: <FiShare2 size={15} className="text-gray-600 shrink-0" />,
      emptyText: "No referrer data recorded yet.",
    },
  ],
];

const ALL_CATEGORIES = FILTER_GROUPS.flat();

type OptionItem = {
  value: string;
  label: string;
  count: number;
};

type AnalyticsFilterMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  urls: ShortUrlItem[];
  visits: FlattenedVisit[];
  cleanBase: string;
  filters: AnalyticsFilters;
  onSetFilter: (key: FilterKey, value?: string) => void;
};

export default function AnalyticsFilterMenu({
  open,
  onOpenChange,
  urls,
  visits,
  cleanBase,
  filters,
  onSetFilter,
}: AnalyticsFilterMenuProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<FilterKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const closeMenu = useCallback(() => {
    onOpenChange(false);
    setActiveCategory(null);
    setSearch("");
  }, [onOpenChange]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open, activeCategory]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        open &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "Escape" && open) {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (
        event.key.toLowerCase() === "f" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isTyping
      ) {
        event.preventDefault();
        onOpenChange(true);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange, closeMenu]);

  const categoryOptions = useMemo<OptionItem[]>(() => {
    if (!activeCategory) return [];

    if (activeCategory === "link") {
      const counts = new Map<string, number>();
      for (const visit of visits) {
        counts.set(visit.urlItem._id, (counts.get(visit.urlItem._id) || 0) + 1);
      }
      return urls
        .map((urlItem) => ({
          value: urlItem._id,
          label: `${cleanBase}/${urlItem.shortId}`,
          count: counts.get(urlItem._id) || 0,
        }))
        .sort((a, b) => b.count - a.count);
    }

    if (activeCategory === "destination") {
      const counts = new Map<string, number>();
      for (const urlItem of urls) {
        if (!counts.has(urlItem.redirectUrl)) {
          counts.set(urlItem.redirectUrl, 0);
        }
      }
      for (const visit of visits) {
        const dest = visit.urlItem.redirectUrl;
        counts.set(dest, (counts.get(dest) || 0) + 1);
      }
      return Array.from(counts.entries())
        .map(([dest, count]) => ({
          value: dest,
          label: stripProtocol(dest),
          count,
        }))
        .sort((a, b) => b.count - a.count);
    }

    const counts = new Map<string, number>();
    for (const visit of visits) {
      const value = getVisitFilterValue(visit, activeCategory);
      if (!value) continue;
      counts.set(value, (counts.get(value) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([value, count]) => ({ value, label: value, count }))
      .sort((a, b) => b.count - a.count);
  }, [activeCategory, urls, visits, cleanBase]);

  const normalizedQuery = search.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!normalizedQuery) return FILTER_GROUPS;
    return FILTER_GROUPS.map((group) =>
      group.filter((item) => item.label.toLowerCase().includes(normalizedQuery))
    ).filter((group) => group.length > 0);
  }, [normalizedQuery]);

  const filteredOptions = useMemo(() => {
    if (!normalizedQuery) return categoryOptions;
    return categoryOptions.filter((option) =>
      option.label.toLowerCase().includes(normalizedQuery)
    );
  }, [categoryOptions, normalizedQuery]);

  const activeCategoryMeta = activeCategory
    ? ALL_CATEGORIES.find((item) => item.key === activeCategory)
    : null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          if (open) {
            closeMenu();
          } else {
            onOpenChange(true);
          }
        }}
        className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200/90 rounded-lg px-3 py-1.5 text-xs font-medium shadow-2xs transition-colors cursor-pointer"
      >
        <IoFilter size={13} className="text-gray-600" />
        <span>Filter</span>
        {activeFilterCount > 0 && (
          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md bg-gray-900 text-white text-[10px] font-mono leading-none">
            {activeFilterCount}
          </span>
        )}
        <FiChevronDown
          size={13}
          className={`text-gray-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...DROPDOWN_PANEL_MOTION}
            className="absolute left-0 mt-1.5 w-[272px] bg-white border border-gray-200/90 rounded-2xl shadow-xl p-2 z-40 overflow-hidden"
          >
            <div className="flex items-center gap-2 bg-gray-50/90 border border-gray-200/70 rounded-xl px-2.5 py-2 mb-1.5">
              <FiSearch size={14} className="text-gray-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  activeCategoryMeta
                    ? `Filter ${activeCategoryMeta.label.toLowerCase()}...`
                    : "Filter..."
                }
                aria-label="Search filters"
                className="w-full min-w-0 bg-transparent text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              {!activeCategory && !search && (
                <kbd className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-white border border-gray-200 text-[10px] font-medium text-gray-400 shrink-0">
                  F
                </kbd>
              )}
            </div>

            {activeCategory && activeCategoryMeta ? (
              <motion.div
                key={`cat-${activeCategory}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <button
                  type="button"
                  aria-label={`Back from ${FILTER_LABELS[activeCategory]}`}
                  onClick={() => {
                    setActiveCategory(null);
                    setSearch("");
                  }}
                  className="w-full flex items-center justify-between gap-2 px-2.5 py-2 mb-1 rounded-lg text-[13px] font-medium text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {activeCategoryMeta.icon}
                    <span className="truncate">
                      {FILTER_LABELS[activeCategory]}
                    </span>
                  </span>
                  <FiChevronDown size={14} className="text-gray-500 shrink-0" />
                </button>

                <div className="border-t border-gray-100 pt-1 space-y-0.5">
                  {filteredOptions.length === 0 ? (
                    <p className="px-2.5 py-6 text-xs text-gray-400 text-center">
                      {search
                        ? "No matching options."
                        : activeCategoryMeta.emptyText}
                    </p>
                  ) : (
                    filteredOptions.map((option, optionIndex) => {
                      const isSelected =
                        filters[activeCategory] === option.value;
                      return (
                        <motion.button
                          key={option.value}
                          type="button"
                          {...dropdownItemMotion(optionIndex)}
                          onClick={() => {
                            onSetFilter(
                              activeCategory,
                              isSelected ? undefined : option.value
                            );
                            closeMenu();
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer text-left ${
                            isSelected
                              ? "bg-gray-100 text-gray-950 font-medium"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {getFilterOptionIcon(activeCategory, option.value)}
                            <span className="truncate">{option.label}</span>
                          </span>
                          <span className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[11px] text-gray-400">
                              {option.count}
                            </span>
                            {isSelected && (
                              <FiCheck size={13} className="text-gray-900" />
                            )}
                          </span>
                        </motion.button>
                      );
                    })
                  )}
                </div>
              </motion.div>
            ) : (
              <div key="cat-root">
                {filteredGroups.length === 0 ? (
                  <p className="px-2.5 py-6 text-xs text-gray-400 text-center">
                    No matching filters.
                  </p>
                ) : (
                  filteredGroups.map((group, groupIndex) => (
                    <motion.div
                      key={groupIndex}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.18,
                        delay: groupIndex * 0.045,
                        ease: "easeOut",
                      }}
                      className={
                        groupIndex > 0
                          ? "border-t border-gray-100 mt-1.5 pt-1.5"
                          : ""
                      }
                    >
                      {group.map((item, itemIndex) => {
                        const hasValue = Boolean(filters[item.key]);
                        return (
                          <motion.button
                            key={item.key}
                            type="button"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.18,
                              delay: groupIndex * 0.045 + itemIndex * 0.025,
                              ease: "easeOut",
                            }}
                            onClick={() => {
                              setActiveCategory(item.key);
                              setSearch("");
                            }}
                            className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-[13px] font-medium text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              {item.icon}
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span className="flex items-center gap-1.5 shrink-0">
                              {hasValue && (
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                              )}
                              <FiChevronRight
                                size={14}
                                className="text-gray-400"
                              />
                            </span>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
