"use client";

import { AnimatePresence, motion } from "motion/react";
import { IoIosClose } from "react-icons/io";
import Button from "@/components/ui/button";
import { Spinner } from "@/components/ui/Loader";
import TooltipBadge from "@/components/ui/TooltipBadge";

type DeleteUrlModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  loading?: boolean;
};

export default function DeleteUrlModal({
  open,
  onClose,
  onConfirm,
  loading = false,
}: DeleteUrlModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => {
            if (!loading) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-link-title"
            className="bg-white rounded-2xl w-full max-w-md border border-gray-200/80 shadow-xl p-6 relative"
          >
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              aria-label="Close modal"
              className="group absolute top-4 right-4 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer disabled:opacity-50"
            >
              <IoIosClose size={22} />
              <TooltipBadge label="Close" position="bottom" align="right" />
            </button>

            <h3
              id="delete-link-title"
              className="text-base font-medium text-gray-950 tracking-tight pr-8"
            >
              Delete Link
            </h3>
            <p className="mt-2 text-sm text-gray-500 leading-relaxed">
              Are you sure you want to delete this link? This action cannot be
              undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={loading}
                onClick={onClose}
                className="rounded-lg"
              >
                Cancel
              </Button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading && <Spinner size="sm" />}
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
