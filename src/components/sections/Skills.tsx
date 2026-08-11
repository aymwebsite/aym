import AnimatedSection from "@/components/ui/AnimatedSection";

const SKILLS = [
  {
    id: "01",
    title: "Digital Marketing",
    desc: "Understanding how digital channels attract, engage, and convert.",
    icon: "📡",
  },
  {
    id: "02",
    title: "Social Media Marketing",
    desc: "Strategic use of social platforms for brand growth and communication.",
    icon: "📱",
  },
  {
    id: "03",
    title: "Content Creation",
    desc: "Creating useful and engaging digital content for different audiences.",
    icon: "✍️",
  },
  {
    id: "04",
    title: "Copywriting",
    desc: "Writing persuasive and purposeful words for marketing and brands.",
    icon: "💬",
  },
  {
    id: "05",
    title: "Email Marketing",
    desc: "Understanding how email builds relationships and drives action.",
    icon: "📧",
  },
  {
    id: "06",
    title: "Lead Generation",
    desc: "Identifying and attracting potential customers and prospects.",
    icon: "🎯",
  },
  {
    id: "07",
    title: "Personal Branding",
    desc: "Building a recognizable identity around your skills and values.",
    icon: "⭐",
  },
  {
    id: "08",
    title: "Brand Strategy",
    desc: "Understanding positioning, messaging, and audience communication.",
    icon: "🧭",
  },
  {
    id: "09",
    title: "Graphic Design",
    desc: "Creating visual materials for digital communication and branding.",
    icon: "🎨",
  },
  {
    id: "10",
    title: "Video Editing",
    desc: "Turning raw footage into polished videos for modern platforms.",
    icon: "🎬",
  },
  {
    id: "11",
    title: "Website Creation",
    desc: "Planning, structuring, and developing functional web presences.",
    icon: "🌐",
  },
  {
    id: "12",
    title: "SEO",
    desc: "Making content discoverable through search engines.",
    icon: "🔍",
  },
  {
    id: "13",
    title: "Digital Advertising",
    desc: "Promoting products and services through online advertising.",
    icon: "💰",
  },
  {
    id: "14",
    title: "Sales & Conversion",
    desc: "Transforming attention into genuine interest and action.",
    icon: "💬",
  },
  {
    id: "15",
    title: "Client Communication",
    desc: "Professional interaction with prospects and collaborators.",
    icon: "🤝",
  },
  {
    id: "16",
    title: "AI & Digital Tools",
    desc: "Using modern AI tools to improve productivity and workflows.",
    icon: "🤖",
  },
  {
    id: "17",
    title: "Online Business",
    desc: "Combining digital skills with business thinking to create opportunities.",
    icon: "🚀",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="w-full max-w-6xl">
        
        <div className="text-center mb-16">
          <AnimatedSection animation="scaleUp" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              17 Modern Digital Skills
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              What You Will Learn
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {SKILLS.map((skill, i) => (
            <AnimatedSection key={skill.id} animation="fadeInUp" delay={0.1 + i * 0.05}>
              <div className="group relative rounded-xl border border-white/[0.05] bg-white/[0.02] p-6 backdrop-blur-sm hover:border-blue-400/20 hover:bg-white/[0.04] transition-all duration-300">
                
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-sm font-bold text-blue-400">{skill.id}</span>
                  <span className="text-xl">{skill.icon}</span>
                </div>

                <h3 className="text-sm font-semibold uppercase tracking-wide text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {skill.title}
                </h3>
                
                <p className="text-[11px] leading-relaxed text-zinc-500">
                  {skill.desc}
                </p>

              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}