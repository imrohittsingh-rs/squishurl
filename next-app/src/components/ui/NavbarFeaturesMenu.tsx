"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FaBoltLightning, FaChevronDown } from "react-icons/fa6";
import { PiLinkLight } from "react-icons/pi";
import { SiSimpleanalytics } from "react-icons/si";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";

export type FeatureNavItem = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
};

export function FeatureNavRow({
  item,
  onClick,
}: {
  item: FeatureNavItem;
  onClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div className="w-8 h-8 rounded-lg bg-gray-100 border border-gray-200/70 text-gray-700 flex items-center justify-center shrink-0 mt-0.5">
        {item.icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-950 leading-snug">
          {item.title}
        </p>
        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
          {item.description}
        </p>
      </div>
    </Link>
  );
}

const PRIMARY_FEATURES: FeatureNavItem[] = [
  {
    title: "Link Shortening",
    description: "Create short, memorable links for easy sharing.",
    href: "/#features",
    icon: <PiLinkLight size={15} />,
  },
  {
    title: "Analytics Dashboard",
    description: "Track clicks, traffic sources, browsers, and visit history.",
    href: "/#features",
    icon: <SiSimpleanalytics size={12} />,
  },
  {
    title: "Manage Links Easily",
    description: "Update destination URLs, delete links, and copy fast.",
    href: "/#features",
    icon: <FaBoltLightning size={13} />,
  },
];

const CHART_BAR_HEIGHTS = [
  "h-2.5",
  "h-4",
  "h-3",
  "h-6",
  "h-4.5",
  "h-7",
  "h-8",
] as const;

type NavbarFeaturesMenuProps = {
  isActive: boolean;
  onNavigateFeatures: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export default function NavbarFeaturesMenu({
  isActive,
  onNavigateFeatures,
}: NavbarFeaturesMenuProps) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [hoverDismissed, setHoverDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const open = pinned || (hovered && !hoverDismissed);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setPinned(false);
        setHovered(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPinned(false);
        setHovered(false);
        setHoverDismissed(true);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggleClick = () => {
    if (open) {
      setPinned(false);
      setHoverDismissed(true);
    } else {
      setPinned(true);
      setHoverDismissed(false);
    }
  };

  const handleItemClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setPinned(false);
    setHovered(false);
    onNavigateFeatures(e);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        setHovered(true);
        setHoverDismissed(false);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setHoverDismissed(false);
      }}
    >
      <button
        type="button"
        onClick={handleToggleClick}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer ${
          open || isActive
            ? "bg-gray-100 text-gray-950"
            : "text-gray-600 hover:text-gray-950 hover:bg-gray-100/60"
        }`}
      >
        <span>Features</span>
        <FaChevronDown
          size={10}
          className={`transition-transform duration-150 ${
            open ? "rotate-180 text-gray-900" : "text-gray-400"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...DROPDOWN_PANEL_MOTION}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50"
          >
            <div className="w-[540px] max-w-[calc(100vw-2rem)] bg-white border border-gray-200/85 rounded-2xl shadow-[0_14px_38px_rgba(17,24,39,0.1)] p-3 overflow-hidden">
              <div className="grid grid-cols-[195px_1fr] gap-3">
                <motion.div {...dropdownItemMotion(0)} className="flex">
                  <Link
                    href="/#features"
                    onClick={handleItemClick}
                    className="flex-1 bg-gray-50/85 hover:bg-gray-100/80 border border-gray-200/75 rounded-xl p-4 flex flex-col justify-between transition-colors group"
                  >
                    <div className="bg-white border border-gray-200/75 rounded-xl p-3 shadow-2xs mb-4">
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-3.5 h-3.5 rounded-full bg-gray-950 shrink-0" />
                          <span className="h-1.5 w-14 rounded-full bg-gray-200" />
                        </div>
                        <span className="h-1.5 w-7 rounded-full bg-blue-500" />
                      </div>
                      <div className="flex items-end justify-between gap-1.5 h-9 px-0.5">
                        {CHART_BAR_HEIGHTS.map((heightClass, index) => (
                          <span
                            key={index}
                            className={`flex-1 ${heightClass} rounded-full bg-gray-800 group-hover:bg-gray-950 transition-colors`}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-950 leading-snug">
                        All Features
                      </p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        Manage links, track performance, and more.
                      </p>
                    </div>
                  </Link>
                </motion.div>

                <div className="flex flex-col justify-between gap-1">
                  {PRIMARY_FEATURES.map((item, idx) => (
                    <motion.div key={item.title} {...dropdownItemMotion(idx + 1)}>
                      <FeatureNavRow item={item} onClick={handleItemClick} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
