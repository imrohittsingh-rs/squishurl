"use client";

import { type MouseEvent } from "react";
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
import { useHoverPinMenu } from "@/lib/useDropdownControls";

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
  const { containerRef, open, close, toggle, hoverProps } = useHoverPinMenu();

  const handleItemClick = (e: MouseEvent<HTMLAnchorElement>) => {
    close();
    onNavigateTools(e);
  };

  return (
    <div ref={containerRef} className="relative" {...hoverProps}>
      <button
        type="button"
        onClick={toggle}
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
