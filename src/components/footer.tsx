const APP_STORE_URL =
  "https://apps.apple.com/us/app/vocalpro-vocal-exercises/id6756432451";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-bold text-brand-900">VocalPro</p>
            <p className="text-sm text-gray-500 mt-1">
              &copy; {new Date().getFullYear()} Hyorok Lee. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <a
              href="/privacy"
              className="text-gray-600 hover:text-brand-700 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="mailto:hyorok.lee@gmail.com"
              className="text-gray-600 hover:text-brand-700 transition-colors"
            >
              Support
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-brand-700 transition-colors"
            >
              App Store
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
