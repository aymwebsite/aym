import AnimatedSection from "@/components/ui/AnimatedSection";

const PROJECTS = [
  { id: 1, title: "PROJECT ALPHA", category: "Brand Strategy", year: "2025" },
  { id: 2, title: "PROJECT NEXUS", category: "Digital Campaign", year: "2025" },
  { id: 3, title: "PROJECT OMEGA", category: "Experience Design", year: "2024" },
];

export default function Work() {
  return (
    <section id="work" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-20">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="w-full max-w-6xl">

        <div className="text-center mb-16">
          <AnimatedSection animation="scaleUp" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
              Selected Work
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="font-display text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
              Modern Digital<br /><span className="text-blue-400">Marketing by AYM</span>
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PROJECTS.map((project, i) => (
            <AnimatedSection key={project.id} animation="fadeInUp" delay={0.3 + i * 0.12}>
              <div className="group cursor-pointer relative overflow-hidden rounded-lg border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-500 hover:border-blue-400/20 hover:bg-white/[0.04] min-h-[260px] flex flex-col justify-between">
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono tracking-widest text-zinc-600 group-hover:text-blue-400 transition-colors">#{String(project.id).padStart(2, "0")}</span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-zinc-500" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>{project.year}</span>
                  </div>
                  
                  <h3 className="text-base uppercase tracking-wide text-white mb-1 group-hover:text-blue-300 transition-colors leading-tight" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                    {project.title}
                  </h3>
                  
                  <p className="text-[11px] tracking-widest uppercase text-zinc-500" style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
                    {project.category}
                  </p>
                </div>

                <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-blue-400/0 to-transparent group-hover:via-blue-400/40 transition-all duration-700" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-lg" />
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>

    </section>
  );
}