import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us - SquishURL",
  description:
    "Learn about SquishURL, a fast and straightforward URL shortener and link analytics platform.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 pt-4">
      <h1 className="text-2xl sm:text-3xl font-medium text-gray-950 tracking-tight mb-3">
        About SquishURL
      </h1>
      <p className="text-sm text-gray-500 leading-relaxed mb-8">
        SquishURL is a simple, fast, and secure URL shortener built to help you
        create clean links, generate QR codes, and understand how your links are
        visited.
      </p>

      <section className="mb-8">
        <h2 className="text-base font-medium text-gray-950 tracking-tight mb-3">
          What we offer
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600 leading-relaxed">
          <li>Short, memorable links with instant redirects</li>
          <li>
            Click analytics with timestamps, referrers, browsers, and IP logs
          </li>
          <li>Downloadable PNG QR codes for every shortened link</li>
          <li>
            Link management to edit destination URLs and remove links anytime
          </li>
          <li>
            Temporary guest links that expire automatically after 15 minutes
          </li>
        </ul>
      </section>

      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium text-gray-950">
            Ready to try it out?
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Start shortening links or explore our features on the homepage.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Button href="/signup" variant="primary" size="sm">
            Get Started
          </Button>
          <Link
            href="/#features"
            className="text-xs font-medium text-gray-600 hover:text-gray-950 px-3 py-2"
          >
            View Features
          </Link>
        </div>
      </div>
    </div>
  );
}
