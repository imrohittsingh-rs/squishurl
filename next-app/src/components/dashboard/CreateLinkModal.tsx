"use client";

import { useState } from "react";
import { IoIosClose } from "react-icons/io";
import { BsArrowReturnLeft } from "react-icons/bs";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import TooltipBadge from "@/components/ui/TooltipBadge";
import { isValidDestinationUrl } from "@/lib/urlValidation";
import { generateShortURL } from "@/services/urlService";
import type { ShortUrlItem } from "@/types/url";

type CreateLinkModalProps = {
  open: boolean;
  onClose: () => void;
  onCreated: (item: ShortUrlItem) => void;
};

export default function CreateLinkModal({
  open,
  onClose,
  onCreated,
}: CreateLinkModalProps) {
  const [urlInput, setUrlInput] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const isValid = isValidDestinationUrl(urlInput);
  const hasError = touched && !isValid;

  const handleClose = () => {
    setTouched(false);
    onClose();
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) {
      toast.error("Please enter a valid URL");
      return;
    }

    setSubmitting(true);
    try {
      const res = await generateShortURL(urlInput);
      toast.success("Short URL generated successfully!");
      onCreated(res.data);
      setUrlInput("");
      setTouched(false);
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate short URL";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg border border-gray-200/80 shadow-xl p-6 relative">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="group absolute top-4 right-4 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
        >
          <IoIosClose size={22} />
          <TooltipBadge label="Close" position="bottom" align="right" />
        </button>

        <div className="mb-5">
          <h2 className="text-xl font-medium text-gray-950 tracking-tight">
            Create a Short Link
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Generate a shareable and trackable short URL redirecting to your
            destination.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="dashboard-url-input"
              className={`block text-xs font-medium mb-2 transition-colors ${
                hasError ? "text-red-600" : "text-gray-700"
              }`}
            >
              Destination URL
            </label>
            <input
              id="dashboard-url-input"
              type="text"
              inputMode="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                setTouched(true);
              }}
              onBlur={() => setTouched(true)}
              placeholder="https://example.com/your-long-url"
              aria-invalid={hasError}
              autoFocus
              className={`w-full bg-white text-gray-950 border rounded-xl px-4 py-3 text-sm focus:outline-none placeholder-gray-400 transition-colors ${
                hasError
                  ? "border-red-500 focus:border-red-500"
                  : "border-gray-200 focus:border-gray-950"
              }`}
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleClose}
              className="rounded-lg"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!isValid}
              loading={submitting}
              className="rounded-lg"
            >
              {submitting ? "Creating..." : "Create Link"}
              {!submitting && <BsArrowReturnLeft size={11} />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
