import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — VocalPro",
  description: "VocalPro privacy policy. We do not collect any user data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 py-20 sm:py-28">
        <Link
          href="/"
          className="text-sm text-brand-700 hover:text-brand-800 mb-8 inline-block"
        >
          &larr; Back to Home
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Privacy Policy
        </h1>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
          <p>
            <strong>Last updated:</strong> March 30, 2026
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            Data Collection
          </h2>
          <p>
            VocalPro does not collect, store, or transmit any personal data. All
            your practice data, exercise sets, and preferences are stored locally
            on your device.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            No Account Required
          </h2>
          <p>
            VocalPro does not require you to create an account or sign in. The
            app works entirely offline with no network requests.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            Third-Party Services
          </h2>
          <p>
            VocalPro does not integrate with any third-party analytics, tracking,
            or advertising services.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8">
            Contact
          </h2>
          <p>
            If you have questions about this privacy policy, contact us at{" "}
            <a
              href="mailto:hyorok.lee@gmail.com"
              className="text-brand-700 hover:text-brand-800"
            >
              hyorok.lee@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
