import { Mic, Search, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

const steps: { number: string; icon: ReactNode; title: string; description: string }[] = [
  {
    number: "01",
    icon: <Mic className="w-7 h-7" />,
    title: "Set Your Vocal Range",
    description:
      "Choose from Bass, Tenor, Alto, or Soprano — we'll set your starting notes to match.",
  },
  {
    number: "02",
    icon: <Search className="w-7 h-7" />,
    title: "Pick Your Exercises",
    description:
      "Browse the curated library or start with VocalPro Essentials. Preview before you add.",
  },
  {
    number: "03",
    icon: <TrendingUp className="w-7 h-7" />,
    title: "Practice & Track Progress",
    description:
      "Build daily streaks, track weekly activity, and add notes as your routine evolves.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Get Started in Minutes
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            No sign-up, no setup. Open the app and start singing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-gradient text-white mb-6 shadow-lg shadow-brand-500/25">
                {step.icon}
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand-900 text-white text-xs font-bold flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
