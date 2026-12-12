"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FaChevronDown, FaQrcode, FaUserClock } from "react-icons/fa6";
import {
  FeatureNavRow,
  type FeatureNavItem,
} from "@/components/ui/NavbarFeaturesMenu";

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
  const [open, setOpen] = useState(false);

  const handleItemClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    onNavigateTools(e);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href="/#features"
        onClick={handleItemClick}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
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
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50"
          >
            <div className="w-[340px] max-w-[calc(100vw-2rem)] bg-white border border-gray-200/85 rounded-2xl shadow-[0_14px_38px_rgba(17,24,39,0.1)] p-2.5 flex flex-col gap-1">
              {FREE_TOOLS.map((item) => (
                <FeatureNavRow
                  key={item.title}
                  item={item}
                  onClick={handleItemClick}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
