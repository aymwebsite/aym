"use client";

import { useRef, useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Image from "next/image";

const WA_LINK =
  "https://wa.me/2347071919417?text=Hi%20AYM%2C%20I'm%20interested%20in%20learning%20more";

const FORMSPREE_URL = "https://formspree.io/f/meajendz";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setSending(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        if (!prefersReducedMotion && buttonRef.current) {
          gsap.to(buttonRef.current, {
            scale: 1.05,
            backgroundColor: "rgba(59,130,246,0.3)",
            duration: 0.15,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut",
            onComplete: () => setSubmitted(true),
          });
        } else {
          setSubmitted(true);
        }

        form.reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        "Unable to send your application. Please check your internet connection and try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-32 text-white"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-[600px] w-[600px] bg-blue-500/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto px-6">
        <div className="text-center mb-14">
          <AnimatedSection animation="blurIn" delay={0.1}>
            <span className="block text-xs uppercase tracking-[0.35em] text-blue-400 mb-6">
              Start Here
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.2}>
            <h2 className="text-center text-lg md:text-2xl lg:text-3xl uppercase tracking-widest text-white mb-3">
              Start Your Journey.
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={0.35}>
            <p className="text-[11px] tracking-widest text-zinc-500 uppercase text-center">
              Two Ways To Start The Conversation
            </p>
          </AnimatedSection>
        </div>

        {!submitted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <AnimatedSection animation="scaleUp" delay={0.45}>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-green-500/25 bg-green-500/[0.04] p-8 transition-all duration-300 hover:border-green-400/50 hover:bg-green-500/[0.08] text-center h-full"
              >
                <span className="text-3xl">💬</span>

                <span className="text-sm font-semibold tracking-wide text-green-400 group-hover:text-green-300">
                  Chat on WhatsApp
                </span>

                <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Ask questions and learn more about the opportunity
                </span>
              </a>
            </AnimatedSection>

            <AnimatedSection animation="scaleUp" delay={0.6}>
              <div className="flex flex-col h-full">
                <div className="text-center mb-6">
                  <span className="text-3xl block mb-3">📝</span>

                  <span className="text-sm font-semibold tracking-wide text-blue-400">
                    Send an Application
                  </span>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 mt-2">
                    Tell me a little about yourself and what you&apos;re
                    looking for
                  </p>
                </div>

                <form
                  action={FORMSPREE_URL}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="flex flex-col justify-between bg-white/[0.02] border border-white/[0.08] rounded-xl p-7 flex-1"
                >
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-2"
                      >
                        Your Name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        required
                        className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-blue-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-2"
                      >
                        Email
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-blue-400/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-2"
                      >
                        Message
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell me a little about yourself and what you're looking for"
                        required
                        className="w-full resize-none rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-blue-400/50"
                      />
                    </div>
                  </div>

                  <button
                    ref={buttonRef}
                    type="submit"
                    disabled={sending}
                    className="mt-6 w-full rounded-lg border border-blue-400/30 bg-blue-500/[0.08] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-blue-500/20 hover:border-blue-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {sending ? "Sending..." : "Send Application →"}
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        ) : (
          <AnimatedSection animation="scaleUp" delay={0.1}>
            <div className="rounded-xl border border-blue-400/20 bg-blue-500/[0.05] p-10 text-center">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-400/10 text-lg text-blue-400">
                ✓
              </div>

              <h3 className="text-lg uppercase tracking-wide text-white mb-2">
                Application Received
              </h3>

              <p className="text-[11px] tracking-widest text-zinc-400 uppercase">
                We will be in touch within 48 hours.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-[11px] uppercase tracking-[0.2em] text-blue-400 hover:text-white transition-colors bg-transparent border-none cursor-pointer"
              >
                ← Send Another
              </button>
            </div>
          </AnimatedSection>
        )}

        <AnimatedSection animation="fadeInUp" delay={0.8}>
          <div className="mt-16 text-center">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full overflow-hidden border-2 border-blue-400/30">
              <Image
                src="/images/aym-profile-3.jpg"
                alt="Abubakry Yahaya Mayowa"
                fill
                className="object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-white mb-6">
              Ready To Start Building?
            </p>

            <p className="text-[11px] tracking-widest text-zinc-500 uppercase mb-8 max-w-md mx-auto">
              You don&apos;t need to have everything figured out. If you&apos;re
              a student, beginner, or young individual who wants to develop
              useful skills, explore opportunities, and learn more about what
              AYM is building, let&apos;s have a conversation.
            </p>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-blue-400/30 bg-blue-500/[0.08] px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/95 backdrop-blur-md transition-all duration-300 hover:bg-blue-500/20 hover:border-blue-400/50"
            >
              Start Your Journey →
            </a>
          </div>
        </AnimatedSection>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[600px] w-[700px] bg-blue-500/[0.04] blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}