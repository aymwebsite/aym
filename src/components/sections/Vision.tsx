import Scene from "@/components/canvas/Scene";
import GlobeCanvas from "@/components/canvas/GlobeCanvas";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Image from "next/image";

export default function Vision() {
  return (
    <section id="vision" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 px-6">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Scene>
          <GlobeCanvas />
        </Scene>
      </div>

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center justify-center py-16">

        <AnimatedSection animation="blurIn" delay={0.1}>
          <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-6">
            Vision
          </span>
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" delay={0.25}>
          <h2 className="text-center text-xl md:text-3xl lg:text-4xl uppercase tracking-widest leading-tight text-white">
            A Future
            <br />Built Before
            <br /><span className="text-blue-400">Graduation.</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" delay={0.45}>
          <p className="mt-6 mx-auto max-w-md text-xs tracking-widest text-zinc-400 uppercase text-center leading-relaxed">
            Where students develop useful skills.
            <br />Where young people explore opportunities.
            <br />Where learning becomes action.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="scaleUp" delay={0.6}>
          <div className="mt-10 relative w-48 h-48 rounded-full overflow-hidden border-2 border-blue-400/30 mx-auto shadow-[0_0_60px_rgba(59,130,246,0.2)]">
            <Image
              src="/images/aym-profile-2.jpg"
              alt="Building the future"
              fill
              className="object-cover"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection animation="scaleUp" delay={0.75}>
          <div className="mt-10 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-400/40" />
            <a href="/contact" className="text-[11px] uppercase tracking-[0.22em] text-blue-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none">
              Explore AYM →
            </a>
            <span className="h-px w-10 bg-blue-400/40" />
          </div>
        </AnimatedSection>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[600px] w-[700px] bg-blue-500/[0.04] blur-[150px] rounded-full pointer-events-none" />

    </section>
  );
}