import AnimatedSection from "@/components/ui/AnimatedSection";

const GROUPS = [
  {
    emoji: "🎓",
    label: "Students",
    desc: "Who want useful digital skills before graduation.",
  },
  {
    emoji: "💻",
    label: "Beginners",
    desc: "Starting from little or no digital experience.",
  },
  {
    emoji: "🚀",
    label: "Young Builders",
    desc: "Exploring entrepreneurship and personal development.",
  },
  {
    emoji: "📈",
    label: "Opportunity Seekers",
    desc: "Looking to develop skills and explore additional income paths.",
  },
  {
    emoji: "🧠",
    label: "Consistent Learners",
    desc: "Willing to grow consistently over time.",
  },
  {
    emoji: "🌍",
    label: "Future-Focused",
    desc: "Who do not want to depend on only one career path.",
  },
];

export default function WhoItsFor() {
  return (
    <section id="whoitsfor" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="w-full max-w-4xl">
        
        <div className="text-center mb-16">
          <AnimatedSection animation="scaleUp" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              Who It&apos;s For
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              Is This Journey
              <br /><span className="text-blue-400">For You?</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.4}>
            <p className="mx-auto max-w-lg text-[11px] tracking-widest text-zinc-500 uppercase text-center leading-relaxed">
              This path isn&apos;t for everyone.
              <br />It&apos;s built for people ready to build alongside their current life.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {GROUPS.map((group, i) => (
            <AnimatedSection key={group.label} animation="scaleUp" delay={0.25 + i * 0.08}>
              <div className="group relative rounded-xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-sm hover:border-blue-400/20 hover:bg-white/[0.05] transition-all duration-300">
                
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{group.emoji}</span>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-1 group-hover:text-blue-300 transition-colors">
                      {group.label}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-zinc-400">
                      {group.desc}
                    </p>
                  </div>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}