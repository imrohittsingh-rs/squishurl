"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { motion } from "motion/react";
import { FaBolt, FaGlobe } from "react-icons/fa6";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import UrlCard from "@/components/urls/UrlCard";
import { isValidDestinationUrl } from "@/lib/urlValidation";
import { useBaseUrl } from "@/lib/useBaseUrl";
import { generateShortURL, getGuestUrl } from "@/services/urlService";
import type { ShortUrlItem } from "@/types/url";

export default function Hero() {
  const [urlInput, setUrlInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [guestUrl, setGuestUrl] = useState<ShortUrlItem | null>(null);
  const baseUrl = useBaseUrl();

  useEffect(() => {
    let active = true;
    getGuestUrl()
      .then((res) => {
        if (active && res.data) {
          setGuestUrl(res.data);
        }
      })
      .catch(() => {
        // Silently ignore if unable to fetch existing guest link
      });
    return () => {
      active = false;
    };
  }, []);

  const handleExploreFeaturesClick = (
    e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => {
    e.preventDefault();
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleExpire = useCallback(() => {
    setGuestUrl(null);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      toast.error("Please enter a destination URL");
      return;
    }
    if (!isValidDestinationUrl(trimmed)) {
      toast.error("Please enter a valid URL (e.g. example.com)");
      return;
    }

    setSubmitting(true);
    try {
      const res = await generateShortURL(trimmed);
      setGuestUrl(res.data);
      setUrlInput("");
      toast.success("Temporary short link created! Expires in 15 minutes.");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to shorten URL";
      toast.error(message);

      if (message.toLowerCase().includes("one active url")) {
        const existing = await getGuestUrl().catch(() => null);
        if (existing?.data) {
          setGuestUrl(existing.data);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative w-full max-w-500 mx-auto overflow-hidden py-14 sm:py-16 md:py-20 text-center px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-t-3xl border-t border-x border-gray-200/75 bg-cover bg-center bg-no-repeat mask-[linear-gradient(to_bottom,black_66%,transparent_100%)]"
        style={{ backgroundImage: 'url("/hero-bg.svg")' }}
      />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-[3.5rem] font-medium text-gray-950 tracking-tight leading-[1.12] mb-5"
        >
          Long URLs?
          <br />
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
            href="/signup"
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
          >
            <FaBolt size={14} />
            Start Shortening - It&apos;s Free
          </Button>
          <Button
            href="/#features"
            onClick={handleExploreFeaturesClick}
            variant="secondary"
            size="md"
            className="w-full sm:w-auto"
          >
            <FaGlobe size={14} />
            Explore Features
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.46, ease: "easeOut" }}
          className="mt-10 sm:mt-12 max-w-xl mx-auto p-2 rounded-2xl bg-white/60 backdrop-blur-md border border-black/[0.06] shadow-[0_10px_35px_rgba(17,24,39,0.06)]"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border border-gray-200/85 p-1.5 pl-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <input
              type="text"
              inputMode="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Enter a destination URL"
              aria-label="Enter a destination URL"
              disabled={submitting}
              className="w-full min-w-0 py-2 sm:py-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:opacity-60"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={submitting}
              className="shrink-0 rounded-lg"
            >
              {submitting ? "Shortening..." : "Shorten"}
            </Button>
          </form>

          {guestUrl && (
            <div className="mt-2 text-left">
              <UrlCard
                url={guestUrl}
                baseUrl={baseUrl}
                onExpire={handleExpire}
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
