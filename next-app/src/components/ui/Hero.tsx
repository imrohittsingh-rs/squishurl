"use client";

import type { MouseEvent } from "react";
import { motion } from "motion/react";
import { FaBolt, FaGlobe, FaStar } from "react-icons/fa6";
import Button from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function Hero() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const primaryAction = user
    ? { href: "/create-url", label: "Create New Link" }
    : { href: "/signup", label: "Start Shortening - It's Free" };

  const secondaryAction = user
    ? { href: "/dashboard", label: "Go to Dashboard" }
    : { href: "/#features", label: "Explore Features" };

  const handleExploreFeaturesClick = (
    e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    if (user) return;
    e.preventDefault();
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full max-w-400 mx-auto overflow-hidden py-14 sm:py-16 md:py-20 text-center px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-t-3xl border-t border-x border-gray-200/75 bg-cover bg-center bg-no-repeat mask-[linear-gradient(to_bottom,black_66%,transparent_100%)]"
        style={{ backgroundImage: 'url("/image-grid.svg")' }}
      />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xs border border-gray-200/80 text-gray-700 text-xs font-medium mb-6 shadow-2xs pointer-events-none select-none"
        >
          <FaStar className="text-gray-500" size={12} />
          Your Smart URL Manager
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-[3.5rem] font-medium text-gray-950 tracking-tight leading-[1.12] mb-5"
        >
          Long URLs?<br />
          <span className="bg-linear-to-r from-gray-950 via-gray-800 to-gray-950 bg-clip-text text-transparent">
            Not Anymore.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
          className="text-gray-600 text-sm sm:text-base md:text-[17px] max-w-xl mx-auto mb-7 font-normal leading-relaxed"
        >
          A simple, fast, and secure way to manage, edit, and track your URLs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-center items-center gap-3"
        >
          <Button
            href={primaryAction.href}
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            <FaBolt size={14} />
            {primaryAction.label}
          </Button>
          <Button
            href={secondaryAction.href}
            onClick={handleExploreFeaturesClick}
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            <FaGlobe size={14} />
            {secondaryAction.label}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46, ease: "easeOut" }}
          className="mt-10 sm:mt-12 max-w-xl mx-auto p-2 rounded-2xl bg-white/60 backdrop-blur-md border border-black/[0.06] shadow-[0_10px_35px_rgba(17,24,39,0.06)]"
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-white rounded-xl border border-gray-200/85 p-1.5 pl-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <input
              type="url"
              placeholder="Enter a destination URL"
              aria-label="Enter a destination URL"
              className="w-full min-w-0 py-2 sm:py-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="shrink-0 rounded-lg"
            >
              Shorten
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
