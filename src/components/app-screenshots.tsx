import Image from "next/image";

const screenshots = [
  { src: "/screenshots/home.jpg", alt: "Build a daily vocal practice habit" },
  { src: "/screenshots/library.jpg", alt: "Explore a curated vocal exercise library" },
  { src: "/screenshots/routines.jpg", alt: "Create custom warm-up routines" },
  { src: "/screenshots/range.jpg", alt: "Personalize exercises to your vocal range" },
  { src: "/screenshots/profile.jpg", alt: "Track streaks, progress, and practice history" },
  { src: "/screenshots/reminders.jpg", alt: "Stay consistent with daily reminders" },
  { src: "/screenshots/welcome.jpg", alt: "Personalized onboarding for your practice goals" },
  { src: "/screenshots/favorites.jpg", alt: "Save your favorite exercises for quick access" },
];

export default function AppScreenshots() {
  return (
    <section id="screenshots" className="py-20 sm:py-28 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            See It in Action
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A clean, focused interface designed for distraction-free practice.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
          {screenshots.map((shot) => (
            <div
              key={shot.src}
              className="flex-shrink-0 snap-center w-56 sm:w-64"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={400}
                height={800}
                className="rounded-2xl shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
