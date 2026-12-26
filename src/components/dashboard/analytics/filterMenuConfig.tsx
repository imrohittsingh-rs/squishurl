import type { ReactNode } from "react";
import { FaChrome } from "react-icons/fa";
import {
  FiBox,
  FiCornerUpRight,
  FiFlag,
  FiLink2,
  FiMap,
  FiMapPin,
  FiShare2,
  FiSmartphone,
} from "react-icons/fi";
import {
  getVisitFilterValue,
  stripProtocol,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import type { ShortUrlItem } from "@/types/url";

export type CategoryItem = {
  key: FilterKey;
  label: string;
  icon: ReactNode;
  emptyText: string;
};

export type OptionItem = {
  value: string;
  label: string;
  count: number;
};

export const FILTER_GROUPS: CategoryItem[][] = [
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

export const ALL_CATEGORIES = FILTER_GROUPS.flat();

export function buildCategoryOptions(
  activeCategory: FilterKey | null,
  urls: ShortUrlItem[],
  visits: FlattenedVisit[],
  cleanBase: string
): OptionItem[] {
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
}
