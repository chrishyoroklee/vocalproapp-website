import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "VocalPro — Daily Vocal Exercises & Training",
  description:
    "Build consistent vocal practice habits with curated exercises, customizable warm-up routines, and progress tracking. Free on the App Store.",
  icons: {
    icon: "/favicon.png",
    apple: "/app-icon.png",
  },
  keywords: [
    "vocal exercises",
    "singing practice",
    "vocal warm-ups",
    "voice training",
    "vocal range",
    "singing app",
  ],
  openGraph: {
    title: "VocalPro — Daily Vocal Exercises & Training",
    description:
      "Build consistent vocal practice habits with curated exercises, customizable warm-up routines, and progress tracking.",
    url: "https://vocalproapp.com",
    siteName: "VocalPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VocalPro — Daily Vocal Exercises & Training",
    description:
      "Build consistent vocal practice habits with curated exercises and progress tracking.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
