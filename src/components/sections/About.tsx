import AnimatedSection from "@/components/ui/AnimatedSection";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="w-full max-w-5xl">
        
        <div className="text-center mb-16">
          <AnimatedSection animation="blurIn" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              My Story
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              I Didn&apos;t Want To Graduate
              <br />And Start From Zero.
            </h2>
          </AnimatedSection>
        </div>

        {/* Photo + Story Layout */}
        <AnimatedSection animation="fadeInUp" delay={0.4}>
          <div className="relative mx-auto max-w-4xl rounded-xl border border-white/[0.05] bg-white/[0.02] p-8 sm:p-12 backdrop-blur-sm">
            
            {/* Photo */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              
              <div className="w-full md:w-1/3 flex-shrink-0">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-white/[0.08]">
                  <Image
                    src="/images/aym-profile-1.jpg"
                    alt="Abubakry Yahaya Mayowa"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Story Content */}
              <div className="w-full md:w-2/3">
                <div className="flex items-center gap-6 pb-6 border-b border-white/[0.06] mb-6">
                  <span className="font-mono text-lg font-bold tracking-[0.15em] text-blue-400">
                    2025
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    Where It Started
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-zinc-200">
                    I started this journey in 2025 as a 100-level student.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    At the time, I was still trying to figure things out. Getting online was not always easy because of data limitations, and although I was not completely without support, I was not financially stable either.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    I often had to ask my parents for money whenever I needed to sort out things for myself.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Being the first of five children made me think differently about my future. I did not want everything to continue depending on my parents. I wanted to find a way to contribute to my own expenses, reduce the pressure on my family, and begin building something for myself.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    I also needed a laptop, but I did not know how I was going to get one.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Then I discovered an opportunity that introduced me to digital skills, business, personal development, and a different way of thinking about my future.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    I started learning. I started practicing. I started building.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Today, I am a 300-level Biochemistry student at LAUTECH, and AYM was born from that journey.
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-white/[0.06]">
                  <span className="text-[11px] tracking-widest text-blue-400 uppercase block mb-3">
                    AYM represents the decision to start building before everything is perfect.
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    My vision is bigger than simply making money. I want to become financially stable, make my parents proud, travel and explore the world, and help other students and young individuals discover useful skills and opportunities before they graduate.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-200 mt-3">
                    I do not want to graduate and then start figuring everything out. I want to build while I am still becoming.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </AnimatedSection>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-96 w-[500px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}