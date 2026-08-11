import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Vision from "@/components/sections/Vision";
import WhoItsFor from "@/components/sections/WhoItsFor";
import HowItWorks from "@/components/sections/HowItWorks";
import Skills from "@/components/sections/Skills";
import WhyAym from "@/components/sections/WhyAym";
import WhyStartNow from "@/components/sections/WhyStartNow";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black">

      <Hero />

      <About />

      <Vision />

      <WhoItsFor />

      <HowItWorks />

      <Skills />

      <WhyAym />

      <WhyStartNow />

      {/* FAQ */}
      <section className="relative z-20 w-full">
        <Faq />
      </section>

      <Contact />

      <Footer />

    </main>
  );
}