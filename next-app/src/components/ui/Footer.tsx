import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/login" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      {label: "About", href: "/about"}
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white text-gray-500 mt-auto border-t border-gray-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-72 bg-top bg-no-repeat bg-[length:100%_100%] sm:bg-[length:1100px_300px]"
        style={{ backgroundImage: 'url("/radial-glow.svg")' }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-8 md:pt-16 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-medium tracking-tight text-gray-950"
            >
              <Image
                src="/logo.png"
                alt="SquishURL Logo"
                width={28}
                height={28}
                className="w-7 h-7 object-contain rounded-lg"
              />
              <span>SquishURL</span>
            </Link>

            <p className="mt-3 text-[13px] font-normal text-gray-500 max-w-xs leading-relaxed">
              A simple, fast, and secure way to manage, edit, and track your
              URLs.
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://github.com/imrohittsingh-rs/squishurl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SquishURL on GitHub"
                className="text-gray-400 hover:text-gray-800 transition-colors"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://x.com/imrohittsingh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-800 transition-colors"
              >
                <FaXTwitter size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[13px] font-medium text-gray-950 mb-3">
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13px] font-normal text-gray-500 hover:text-gray-950 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-100 text-xs text-gray-500">
          <p>
            &copy; <CopyrightYear /> SquishURL. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
