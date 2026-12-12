"use client";

import ConfirmModal from "@/components/ui/ConfirmModal";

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
    <ConfirmModal
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete Link"
      description="Are you sure you want to delete this link? This action cannot be undone."
      confirmLabel="Delete"
      loadingLabel="Deleting..."
      loading={loading}
    />
  );
}
