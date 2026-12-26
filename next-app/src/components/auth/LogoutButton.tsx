"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { GoSignOut } from "react-icons/go";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { authClient } from "@/lib/auth-client";

type LogoutButtonProps = {
  children?: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  confirmMessage?: string | false;
  redirectTo?: string;
  onSuccess?: () => void;
  onConfirmOpenChange?: (open: boolean) => void;
};

export default function LogoutButton({
  children = "Sign Out",
  variant = "secondary",
  size = "sm",
  fullWidth = false,
  className = "",
  confirmMessage = "Are you sure you want to sign out of your account?",
  redirectTo = "/login",
  onSuccess,
  onConfirmOpenChange,
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const setModalOpen = (nextOpen: boolean) => {
    setConfirmOpen(nextOpen);
    onConfirmOpenChange?.(nextOpen);
  };

  const performLogout = async () => {
    setLoading(true);
    try {
      const result = await authClient.signOut();

      if (result?.error) {
        toast.error(result.error.message || "Failed to log out");
        return;
      }

      toast.success("Logged out successfully");
      setModalOpen(false);
      onSuccess?.();
      router.replace(redirectTo);
      router.refresh();
    } catch {
      toast.error("Failed to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    if (confirmMessage === false) {
      void performLogout();
      return;
    }
    setModalOpen(true);
  };

  return (
    <>
      <Button
        type="button"
        onClick={handleClick}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        loading={loading}
        className={className}
      >
        {!loading && <GoSignOut size={14} className="shrink-0" />}
        {loading ? "Signing out..." : children}
      </Button>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={performLogout}
        title="Sign Out"
        description={
          confirmMessage || "Are you sure you want to sign out of your account?"
        }
        confirmLabel="Sign Out"
        loadingLabel="Signing out..."
        loading={loading}
      />
    </>
  );
}
