import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions - SquishURL",
  description: "Terms of use for creating and managing shortened links with SquishURL.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
      <h1 className="text-3xl font-medium text-gray-950 tracking-tight mb-4">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-gray-500 mb-8">
        Guidelines for using SquishURL to shorten and manage links.
      </p>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Acceptable Use
          </h2>
          <p>
            You are responsible for the destination URLs you shorten through
            SquishURL. Do not use the service to distribute malware, phishing
            pages, spam, or unlawful content.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Account Responsibility
          </h2>
          <p>
            Keep your account credentials secure and notify the site
            administrator if you suspect unauthorized access to your account.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Service Availability
          </h2>
          <p>
            SquishURL is provided on an as-is basis. Links violating acceptable
            use standards may be disabled or removed without prior notice.
          </p>
        </section>
      </div>
    </div>
  );
}
