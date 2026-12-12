"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaHouse,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { SiSimpleanalytics } from "react-icons/si";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import UrlCard from "@/components/urls/UrlCard";
import AnalyticsModal from "@/components/urls/AnalyticsModal";
import { isValidDestinationUrl } from "@/lib/urlValidation";
import { deleteUrl, generateShortURL, updateUrl } from "@/services/urlService";
import type { DashboardUser, ShortUrlItem } from "@/types/url";

type CreateUrlFormProps = {
  user: DashboardUser;
};

export default function CreateUrlForm({ user }: CreateUrlFormProps) {
  const router = useRouter();

  const [urlInput, setUrlInput] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [createdUrl, setCreatedUrl] = useState<ShortUrlItem | null>(null);
  const [activeAnalyticsUrl, setActiveAnalyticsUrl] =
    useState<ShortUrlItem | null>(null);

  const isValid = isValidDestinationUrl(urlInput);
  const hasError = touched && !isValid;

  const baseUrl = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => "http://localhost:3000"
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) {
      toast.error("Please enter a valid URL");
      return;
    }

    setSubmitting(true);
    setCreatedUrl(null);

    try {
      const res = await generateShortURL(urlInput);
      toast.success("Short URL generated successfully!");
      setCreatedUrl(res.data);
      setUrlInput("");
      setTouched(false);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to generate short URL"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCreated = async (id: string) => {
    try {
      await deleteUrl(id);
      setCreatedUrl(null);
      toast.success("Link deleted successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete link");
    }
  };

  const handleUpdateCreated = async (id: string, updatedUrlStr: string) => {
    try {
      const res = await updateUrl(id, updatedUrlStr);
      toast.success("Destination URL updated!");
      setCreatedUrl((prev) =>
        prev ? { ...prev, redirectUrl: res.data.redirectUrl } : null
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update URL");
      throw err;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pb-16">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-200/80 cursor-pointer"
        >
          <FaArrowLeft /> Back
        </button>
        <div className="flex gap-2">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-200/80"
          >
            <FaHouse /> Home
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-200/80"
          >
            <SiSimpleanalytics size={11} /> Dashboard
          </Link>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div className="mb-6">
          <h1 className="text-2xl font-medium text-gray-950 tracking-tight">
            Create a Short Link
          </h1>
          <p className="text-gray-500 text-xs mt-1">
            Generate an instantly shareable and traceable short URL redirecting
            to your destination.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="url-input"
              className={`block text-xs font-medium mb-2 transition-colors ${
                hasError ? "text-red-600" : "text-gray-800"
              }`}
            >
              Destination URL
            </label>
            <input
              id="url-input"
              type="text"
              inputMode="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                setTouched(true);
              }}
              onBlur={() => setTouched(true)}
              placeholder="https://example.com/some/long/messy-url-path"
              aria-invalid={hasError}
              className={`w-full bg-white text-gray-950 border rounded-xl px-4 py-3.5 text-sm focus:outline-none placeholder-gray-400 transition-colors ${
                hasError
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-200 focus:border-gray-950"
              }`}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            fullWidth
            disabled={!isValid}
            loading={submitting}
          >
            {submitting ? "Squishing Link..." : "Shorten URL"}
            {!submitting && <FaWandMagicSparkles className="text-xs" />}
          </Button>
        </form>

        {createdUrl && (
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-medium text-gray-900 uppercase tracking-wider">
                Successfully Generated!
              </h2>
              <button
                type="button"
                onClick={() => setCreatedUrl(null)}
                className="text-xs text-gray-400 hover:text-gray-900 font-medium cursor-pointer"
              >
                Shorten Another
              </button>
            </div>

            <UrlCard
              user={user}
              url={createdUrl}
              baseUrl={baseUrl}
              onDelete={handleDeleteCreated}
              onUpdate={handleUpdateCreated}
              onViewAnalytics={setActiveAnalyticsUrl}
            />
          </div>
        )}
      </div>

      {activeAnalyticsUrl && (
        <AnalyticsModal
          url={activeAnalyticsUrl}
          onClose={() => setActiveAnalyticsUrl(null)}
          baseUrl={baseUrl}
        />
      )}
    </div>
  );
}
