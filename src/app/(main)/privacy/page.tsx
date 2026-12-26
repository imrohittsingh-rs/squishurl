import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - SquishURL",
  description: "Privacy practices for SquishURL accounts, short links, and visit analytics.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
      <h1 className="text-3xl font-medium text-gray-950 tracking-tight mb-4">
        Privacy Policy
      </h1>
      <p className="text-sm text-gray-500 mb-8">
        How SquishURL handles account information, shortened links, and visit data.
      </p>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Account Information
          </h2>
          <p>
            When you sign up for SquishURL, we collect your name, email address,
            and authentication credentials solely to create and secure your
            account session.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Links and Analytics
          </h2>
          <p>
            We store the destination URLs you shorten and basic redirect visit
            information so you can manage your links and view click activity in
            your dashboard.
          </p>
        </section>

        <section>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            Data Usage
          </h2>
          <p>
            SquishURL does not sell your personal information to third parties.
            Authentication sessions use secure cookies required for login state.
          </p>
        </section>
      </div>
    </div>
  );
}
