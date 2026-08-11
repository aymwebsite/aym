import AnimatedSection from "@/components/ui/AnimatedSection";

const REASONS = [
  {
    title: "Skill + Direction",
    desc: "Not just learning tools — understanding how they fit into a bigger picture.",
  },
  {
    title: "Community & Network",
    desc: "Connect with people who are also learning, developing themselves, and exploring new opportunities.",
  },
  {
    title: "Practical Experience",
    desc: "Real application, not just theory. Build things that matter.",
  },
];

export default function WhyAym() {
  return (
    <section id="whyaym" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="w-full max-w-4xl">
        
        <div className="text-center mb-16">
          <AnimatedSection animation="blurIn" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              Why AYM
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              More Than Learning.
              <br /><span className="text-blue-400">It&apos;s Building Direction.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.4}>
            <p className="mt-6 mx-auto max-w-md text-[11px] tracking-widest text-zinc-500 uppercase leading-relaxed">
              AYM brings together digital skills, practical application,
              mentorship, and opportunity into one intentional journey.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="scaleUp" delay={0.55}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <span className="text-sm font-semibold tracking-wider text-blue-400 uppercase">LEARN</span>
              
              <svg className="w-6 h-6 text-blue-400/40 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              
              <span className="text-sm font-semibold tracking-wider text-white uppercase">APPLY</span>
              
              <svg className="w-6 h-6 text-blue-400/40 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              
              <span className="text-sm font-semibold tracking-wider text-blue-400 uppercase">BUILD</span>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="fadeInUp" delay={0.7}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            {REASONS.map((reason, i) => (
              <div key={i} className="rounded-lg border border-white/[0.04] bg-white/[0.01] p-7 backdrop-blur-sm hover:border-blue-400/15 hover:bg-white/[0.03] transition-colors">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-[11px] leading-relaxed tracking-wide text-zinc-500">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}