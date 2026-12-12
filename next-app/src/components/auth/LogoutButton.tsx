"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { GoSignOut } from "react-icons/go";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";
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
};

export default function LogoutButton({
  children = "Sign Out",
  variant = "secondary",
  size = "sm",
  fullWidth = false,
  className = "",
  confirmMessage = "Are you sure you want to logout?",
  redirectTo = "/login",
  onSuccess,
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (confirmMessage && !window.confirm(confirmMessage)) {
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.signOut();

      if (result?.error) {
        toast.error(result.error.message || "Failed to log out");
        return;
      }

      toast.success("Logged out successfully");
      onSuccess?.();
      router.replace(redirectTo);
      router.refresh();
    } catch {
      toast.error("Failed to log out. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      onClick={handleLogout}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      loading={loading}
      className={className}
    >
      {!loading && <GoSignOut size={14} className="shrink-0" />}
      {loading ? "Signing out..." : children}
    </Button>
  );
}
