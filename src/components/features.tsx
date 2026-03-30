import {
  BookOpen,
  ListMusic,
  SlidersHorizontal,
  Flame,
  WifiOff,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

const features: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Curated Exercise Library",
    description:
      "Browse warm-ups and vocal exercises. Preview any exercise before adding it to your practice flow.",
  },
  {
    icon: <ListMusic className="w-6 h-6" />,
    title: "Custom Warm-Up Routines",
    description:
      "Build personalized exercise sets based on your goals, voice type, and practice focus.",
  },
  {
    icon: <SlidersHorizontal className="w-6 h-6" />,
    title: "Flexible Pitch & Tempo",
    description:
      "Adjust pitch range up to 30 semitones and set tempo to match your comfort level.",
  },
  {
    icon: <Flame className="w-6 h-6" />,
    title: "Practice Streaks",
    description:
      "Track daily streaks and weekly activity to build consistency and stay motivated.",
  },
  {
    icon: <WifiOff className="w-6 h-6" />,
    title: "Fully Offline",
    description:
      "Practice anywhere with no internet required. Your data stays on your device — no account needed.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Daily Suggestions",
    description:
      "Get a \"Today's Exercise\" recommendation to keep your practice fresh and varied.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Everything You Need to Practice
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Designed by musicians for intentional vocal practice. No distractions,
            just focused improvement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-200 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
