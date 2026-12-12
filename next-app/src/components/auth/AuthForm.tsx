"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { FaCircleCheck, FaEye, FaEyeSlash } from "react-icons/fa6";
import toast from "react-hot-toast";
import Button from "@/components/ui/button";

type AuthFormProps = {
  mode: "login" | "signup";
};

const PASSWORD_CHECKS = [
  { key: "length", label: "8 characters" },
  { key: "uppercase", label: "Uppercase letter" },
  { key: "lowercase", label: "Lowercase letter" },
  { key: "number", label: "Number" },
  { key: "special", label: "Special character" },
] as const;

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const isPasswordValid = Object.values(checks).every(Boolean);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSignup && !isPasswordValid) {
      toast.error("Please satisfy all password requirements.");
      return;
    }

    setLoading(true);

    try {
      const result = isSignup
        ? await authClient.signUp.email({
            name,
            email,
            password,
            image: "/images/defaultUser.png",
          })
        : await authClient.signIn.email({
            email,
            password,
          });

      if (result.error) {
        const message =
          result.error.message ||
          (isSignup ? "Signup failed" : "Invalid email or password");
        toast.error(message);
        return;
      }

      toast.success(
        isSignup ? "Account created successfully!" : "Welcome back!",
      );
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-white text-gray-950 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#111111] placeholder-gray-400 transition-colors";

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-80 flex justify-center overflow-hidden"
      >
        <div className="relative h-full w-full max-w-4xl">
          <div
            className="absolute -top-28 left-1/2 -translate-x-[68%] h-72 w-[34rem]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(245, 208, 138, 0.55) 0%, rgba(246, 224, 178, 0.28) 45%, transparent 72%)",
            }}
          />
          <div
            className="absolute -top-28 left-1/2 -translate-x-[32%] h-72 w-[34rem]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(226, 186, 204, 0.50) 0%, rgba(238, 212, 224, 0.25) 45%, transparent 72%)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[390px] space-y-6">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/logo.png"
            alt="SquishUrl Logo"
            width={48}
            height={48}
            className="w-12 h-12 object-contain rounded-xl mb-4"
            priority
          />

          <h1 className="text-2xl font-medium text-gray-900 tracking-tight">
            {isSignup
              ? "Create your SquishUrl account"
              : "Login to your account"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-900 mb-1.5"
              >
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                autoComplete="name"
                required
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-900 mb-1.5"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-900 mb-1.5"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={isSignup ? "new-password" : "current-password"}
                required
                className="w-full bg-white text-gray-950 border border-gray-200 rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-4 focus:ring-gray-950/5 focus:border-[#111111] placeholder-gray-400 transition-all shadow-sm"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <FaEyeSlash className="text-base" />
                ) : (
                  <FaEye className="text-base" />
                )}
              </button>
            </div>

            {isSignup && (
              <div className="flex flex-wrap gap-x-3.5 gap-y-2 mt-3 text-[11px] font-medium text-gray-400">
                {PASSWORD_CHECKS.map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-1.5">
                    <FaCircleCheck
                      className={`w-3.5 h-3.5 shrink-0 overflow-visible transition-colors ${
                        checks[key] ? "text-emerald-500" : "text-gray-300"
                      }`}
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
            className="mt-3 text-sm"
          >
            {loading
              ? isSignup
                ? "Creating account..."
                : "Logging in..."
              : isSignup
                ? "Sign Up"
                : "Login"}
          </Button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-500">
          {isSignup ? "Already have an account? " : "Don't have an account? "}

          <Link
            href={isSignup ? "/login" : "/signup"}
            className="text-gray-950 hover:text-black font-medium hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </Link>
        </div>
      </div>
    </div>
  );
}
