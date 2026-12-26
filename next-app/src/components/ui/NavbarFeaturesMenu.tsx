"use client";

import { type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FaArrowRight, FaBoltLightning, FaChevronDown } from "react-icons/fa6";
import { PiLinkLight } from "react-icons/pi";
import { SiSimpleanalytics } from "react-icons/si";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import { useHoverPinMenu } from "@/lib/useDropdownControls";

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

type NavbarFeaturesMenuProps = {
  isActive: boolean;
  onNavigateFeatures: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export default function NavbarFeaturesMenu({
  isActive,
  onNavigateFeatures,
}: NavbarFeaturesMenuProps) {
  const { containerRef, open, close, toggle, hoverProps } = useHoverPinMenu();

  const handleItemClick = (e: MouseEvent<HTMLAnchorElement>) => {
    close();
    onNavigateFeatures(e);
  };

  return (
    <div ref={containerRef} className="relative" {...hoverProps}>
      <button
        type="button"
        onClick={toggle}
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
                    className="relative flex-1 overflow-hidden border border-gray-200/80 rounded-xl p-4 flex flex-col justify-between transition-colors group bg-white"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundImage: 'url("/hero-bg-grid.svg")' }}
                    />

                    <div className="relative z-10">
                      <div className="w-9 h-9 rounded-lg bg-white border border-gray-200/80 shadow-2xs flex items-center justify-center mb-3.5">
                        <Image
                          src="/logo.svg"
                          alt="SquishURL"
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain"
                        />
                      </div>
                      <p className="text-sm font-medium text-gray-950 leading-snug">
                        All Features
                      </p>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                        Short links, analytics, QR codes, and link controls in
                        one place.
                      </p>
                    </div>

                    <span className="relative z-10 inline-flex items-center gap-1.5 text-xs font-medium text-gray-900 mt-4">
                      <span>Explore features</span>
                      <FaArrowRight
                        size={10}
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </span>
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
