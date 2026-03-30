import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Features from "@/components/features";
import HowItWorks from "@/components/how-it-works";
import AppScreenshots from "@/components/app-screenshots";
import DownloadCTA from "@/components/download-cta";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AppScreenshots />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
