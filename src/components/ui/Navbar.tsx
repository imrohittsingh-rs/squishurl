"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DROPDOWN_PANEL_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import { AnimatePresence, motion } from "motion/react";
import { authClient } from "@/lib/auth-client";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosClose } from "react-icons/io";
import Button from "@/components/ui/button";
import NavbarFeaturesMenu from "@/components/ui/NavbarFeaturesMenu";
import NavbarFreeToolsMenu from "@/components/ui/NavbarFreeToolsMenu";

export default function Navbar() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFeaturesClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      document
        .getElementById("features")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const desktopNavLinkClass = (href: string) => {
    const isActive = pathname === href;
    return `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "bg-gray-100 text-gray-950"
        : "text-gray-600 hover:text-gray-950 hover:bg-gray-100/60"
    }`;
  };

  const mobileNavLinkClass = (href: string) => {
    const isActive = pathname === href;
    return `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "bg-gray-100 text-gray-950"
        : "text-gray-600 hover:text-gray-950 hover:bg-gray-50"
    }`;
  };

  return (
    <nav className="bg-white/95 backdrop-blur-xs border-b border-gray-100 py-3 mb-8 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2 text-lg font-medium tracking-tight text-gray-950 shrink-0 justify-self-start"
          >
            <Image
              src="/logo.svg"
              alt="SquishUrl Logo"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain rounded-lg"
            />
            <span>SquishURL</span>
          </Link>

          <div className="hidden md:flex items-center justify-center gap-1">
            <NavbarFeaturesMenu
              isActive={pathname === "/features"}
              onNavigateFeatures={handleFeaturesClick}
            />
            <NavbarFreeToolsMenu onNavigateTools={handleFeaturesClick} />
            <Link href="/about" className={desktopNavLinkClass("/about")}>
              About us
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2.5 justify-self-end">
            {user ? (
              <Button
                href="/dashboard"
                variant="primary"
                size="sm"
                className="rounded-lg"
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  href="/login"
                  variant="secondary"
                  size="sm"
                  className="rounded-lg"
                >
                  Login
                </Button>
                <Button
                  href="/signup"
                  variant="primary"
                  size="sm"
                  className="rounded-lg"
                >
                  Sign up
                </Button>
              </>
            )}
          </div>

          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="text-gray-700 hover:text-gray-950 cursor-pointer"
            >
              {isOpen ? (
                <IoIosClose size={22} />
              ) : (
                <RxHamburgerMenu size={18} />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              {...DROPDOWN_PANEL_MOTION}
              className="md:hidden mt-3.5 pt-3.5 border-t border-gray-100 flex flex-col gap-3.5 overflow-hidden"
            >
              <motion.div {...dropdownItemMotion(0)}>
                <Link
                  href="/#features"
                  onClick={handleFeaturesClick}
                  className={mobileNavLinkClass("/features")}
                >
                  Features
                </Link>
              </motion.div>
              <motion.div {...dropdownItemMotion(1)}>
                <Link
                  href="/#features"
                  onClick={handleFeaturesClick}
                  className={mobileNavLinkClass("/free-tools")}
                >
                  Free Tools
                </Link>
              </motion.div>
              <motion.div {...dropdownItemMotion(2)}>
                <Link
                  href="/about"
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClass("/about")}
                >
                  About us
                </Link>
              </motion.div>

              <motion.div
                {...dropdownItemMotion(3)}
                className="border-t border-gray-100 pt-3.5 flex flex-col gap-3"
              >
                {user ? (
                  <Button
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    variant="primary"
                    size="sm"
                    fullWidth
                  >
                    Dashboard
                  </Button>
                ) : (
                  <div className="flex gap-3">
                    <Button
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                    >
                      Login
                    </Button>
                    <Button
                      href="/signup"
                      onClick={() => setIsOpen(false)}
                      variant="primary"
                      size="sm"
                      className="flex-1"
                    >
                      Sign up
                    </Button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
