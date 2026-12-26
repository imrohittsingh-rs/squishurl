"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaChevronDown, FaQrcode, FaUserClock } from "react-icons/fa6";
import {
  FeatureNavRow,
  type FeatureNavItem,
} from "@/components/ui/NavbarFeaturesMenu";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";

const FREE_TOOLS: FeatureNavItem[] = [
  {
    title: "Temporary Guest Link",
    description: "Create a temporary link that expires in 15 minutes.",
    href: "/#features",
    icon: <FaUserClock size={13} />,
  },
  {
    title: "Dynamic QR Code",
    description: "Generate and download PNG QR codes for every link.",
    href: "/#features",
    icon: <FaQrcode size={13} />,
  },
];

type NavbarFreeToolsMenuProps = {
  onNavigateTools: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export default function NavbarFreeToolsMenu({
  onNavigateTools,
}: NavbarFreeToolsMenuProps) {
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
    onNavigateTools(e);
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
          open
            ? "bg-gray-100 text-gray-950"
            : "text-gray-600 hover:text-gray-950 hover:bg-gray-100/60"
        }`}
      >
        <span>Free Tools</span>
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
            <div className="w-[340px] max-w-[calc(100vw-2rem)] bg-white border border-gray-200/85 rounded-2xl shadow-[0_14px_38px_rgba(17,24,39,0.1)] p-2.5 flex flex-col gap-1 overflow-hidden">
              {FREE_TOOLS.map((item, idx) => (
                <motion.div key={item.title} {...dropdownItemMotion(idx)}>
                  <FeatureNavRow item={item} onClick={handleItemClick} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
