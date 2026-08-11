import AnimatedSection from "@/components/ui/AnimatedSection";

export default function WhyStartNow() {
  return (
    <section id="whystartnow" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 px-6 py-28">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

      <div className="w-full max-w-3xl">

        <div className="text-center mb-16">
          <AnimatedSection animation="blurIn" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-8">
              Urgency
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white">
              Your Future Doesn&apos;t Start
              <br />
              <span className="text-blue-400">After Graduation</span>
            </h2>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="fadeInUp" delay={0.4}>
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-8 sm:p-12 backdrop-blur-sm">
            
            <p className="text-sm leading-loose text-zinc-200 mb-6">
              Your future doesn&apos;t start after graduation.
            </p>

            <p className="text-sm leading-loose text-zinc-300 mb-6">
              You don&apos;t need to wait until you have a degree, a perfect CV, or years of experience before you start developing something valuable.
            </p>

            <p className="text-sm leading-loose text-zinc-300 mb-6">
              Start building skills while you&apos;re still a student so that by the time graduation comes, you&apos;re not starting from zero.
            </p>

            <p className="text-sm leading-loose text-zinc-300 mb-6">
              Don&apos;t graduate and then start figuring everything out.
              <br />
              <span className="text-blue-400">Start preparing now.</span>
            </p>

            <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

            <p className="text-base italic tracking-wide text-white/90 text-center">
              &quot;The goal isn&apos;t simply to give you information
              <br />
              and leave you alone.&quot;
              <br />
              <span className="text-blue-400 not-italic font-semibold">
                It&apos;s to help you learn → apply → build.
              </span>
            </p>

          </div>
        </AnimatedSection>

        <AnimatedSection animation="scaleUp" delay={0.65}>
          <div className="mt-12 text-center">
            <a 
              href="/contact" 
              className="inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-500/[0.08] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/95 backdrop-blur-md transition-all duration-300 hover:bg-blue-500/20 hover:border-blue-400/50"
            >
              Start Your Journey Now
              <span>→</span>
            </a>
          </div>
        </AnimatedSection>

      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />

    </section>
  );
}