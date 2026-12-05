import Hero from "@/components/Hero";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import InlineCTA from "@/components/InlineCTA";
import WhyTrack from "@/components/WhyTrack";
import Features from "@/components/Features";
import TherapyCallout from "@/components/TherapyCallout";
import CalendarPreview from "@/components/CalendarPreview";
import Testimonials from "@/components/Testimonials";
import GetStarted from "@/components/GetStarted";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Cost from "@/components/Cost";
import Founder from "@/components/Founder";
import CouplesCount from "@/components/CouplesCount";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta("fiftytwoormore - the 52-week intimacy streak app for couples", "/");

  return (
    <>
    <Header />
    <main className="min-h-screen">
      <Hero />
      <About />
      <HowItWorks />
      <InlineCTA label="Try it with your partner ❤️" reassurance="Free during beta. No credit card." />
      <WhyTrack />
      <Features />
      <TherapyCallout />
      <CalendarPreview />
      <Founder />
      <CouplesCount />
      <Testimonials />
      <GetStarted />
      <Cost />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
    </>
  );
};

export default Index;
