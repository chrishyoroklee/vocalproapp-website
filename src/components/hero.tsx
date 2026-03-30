import Image from "next/image";

const APP_STORE_URL =
  "https://apps.apple.com/us/app/vocalpro-vocal-exercises/id6756432451";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-brand-gradient opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-pink/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
              Your Voice,{" "}
              <span className="text-transparent bg-clip-text bg-brand-gradient">
                Elevated
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0">
              Build consistent vocal practice habits with curated exercises,
              customizable warm-up routines, and progress tracking. No account
              needed, fully offline.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-800 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-800/25"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Download on the App Store
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-brand-200 text-brand-800 font-semibold rounded-xl hover:bg-brand-50 transition-colors"
              >
                Learn More
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-500">Free &middot; No sign-up required</p>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="animate-float">
              <div className="relative w-64 sm:w-72">
                <Image
                  src="/screenshots/home.jpg"
                  alt="VocalPro app home screen"
                  width={600}
                  height={1200}
                  className="rounded-3xl shadow-2xl shadow-brand-900/20"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
