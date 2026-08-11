import AnimatedSection from "@/components/ui/AnimatedSection";

const PHASES = [
  {
    number: "01",
    title: "Learn",
    desc: "Build practical digital skills and understand how they can be applied in the real world.",
  },
  {
    number: "02",
    title: "Apply",
    desc: "Put what you learn into practice, develop experience, and start creating value.",
  },
  {
    number: "03",
    title: "Build",
    desc: "Apply what you learn, explore available opportunities, develop your network, and begin building your own direction.",
  },
];

export default function HowItWorks() {
  return (
    <section id="howitworks" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="w-full max-w-5xl">
        
        <div className="text-center mb-20">
          <AnimatedSection animation="blurIn" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              Process
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              How It Works
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.35}>
            <p className="mt-6 text-[11px] tracking-widest text-zinc-500 uppercase text-center">
              A simple 3-phase journey.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PHASES.map((phase, i) => (
            <AnimatedSection key={phase.number} animation="fadeInUp" delay={0.25 + i * 0.15}>
              <div className="group relative bg-white/[0.02] border border-white/[0.05] rounded-xl p-8 backdrop-blur-sm hover:border-blue-400/20 hover:bg-white/[0.05] transition-all duration-500 h-full flex flex-col">
                
                <div className="mb-5 inline-flex self-start rounded-full bg-blue-500/10 border border-blue-400/20 px-4 py-1.5">
                  <span className="font-mono text-sm font-bold tracking-wider text-blue-400">
                    {phase.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold uppercase tracking-wide text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {phase.title}
                </h3>

                <p className="text-[11px] leading-relaxed tracking-wide text-zinc-400 mt-auto">
                  {phase.desc}
                </p>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fadeInUp" delay={0.7}>
          <p className="mt-16 text-center text-[11px] tracking-widest text-zinc-500 uppercase">
            You don&apos;t need to know everything before you begin.
            <br />
            You need to be willing to start learning.
          </p>
        </AnimatedSection>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}