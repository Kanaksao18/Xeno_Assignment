import Navbar from "@/components/marketing/Navbar";
import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import HowItWorks from "@/components/marketing/HowItWorks";
import Footer from "@/components/marketing/Footer";
import BackgroundGradient from "@/components/shared/BackgroundGradient";

export default function LandingPage() {
  return (
    <>
      <BackgroundGradient />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks/>
      <Footer />
    </>
  );
}