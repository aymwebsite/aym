"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const logoRef = useRef<HTMLImageElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.fromTo(
      logoRef.current,
      {
        opacity: 0,
        y: -25,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
      }
    )
      .fromTo(
        nameRef.current,
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
        },
        "-=0.55"
      )
      .fromTo(
        taglineRef.current,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        "-=0.35"
      )
      .fromTo(
        ctaRef.current,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        "-=0.25"
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">

      {/* Main blue atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,64,175,0.14)_0%,rgba(0,0,0,0)_62%)]" />

      {/* Central glow */}
      <div className="pointer-events-none absolute left-1/2 top-[42%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.045] blur-[130px]" />

      {/* Hero content */}
      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          w-full
          flex-col
          items-center
          justify-center
          px-5
          pt-20
          pb-16
          text-center
        "
      >

        {/* AYM LOGO */}
        <div className="relative flex w-full items-center justify-center">

          {/* Logo glow */}
          <div
            className="
              pointer-events-none
              absolute
              h-48
              w-72
              rounded-full
              bg-blue-500/15
              blur-[90px]
              sm:h-64
              sm:w-[420px]
              md:h-72
              md:w-[520px]
              lg:h-80
              lg:w-[620px]
            "
          />

          <img
            ref={logoRef}
            src="/images/aym-logo.png"
            alt="AYM Logo"
            className="
              relative
              z-10
              h-auto
              w-[260px]
              max-w-[82vw]
              object-contain
              drop-shadow-[0_0_45px_rgba(59,130,246,0.38)]
              sm:w-[340px]
              md:w-[500px]
              lg:w-[620px]
              xl:w-[700px]
            "
          />
        </div>

        {/* NAME */}
        <h1
          ref={nameRef}
          className="
            mt-8
            whitespace-nowrap
            font-serif
            text-[15px]
            font-bold
            uppercase
            tracking-[0.055em]
            text-white
            sm:mt-10
            sm:text-xl
            sm:tracking-[0.09em]
            md:text-3xl
            md:tracking-[0.12em]
            lg:mt-12
            lg:text-4xl
            xl:text-[44px]
          "
        >
          ABUBAKRY YAHAYA MAYOWA
        </h1>

        {/* TAGLINE */}
        <p
          ref={taglineRef}
          className="
            mt-4
            max-w-[92%]
            font-serif
            text-[9px]
            uppercase
            tracking-[0.16em]
            text-zinc-400
            sm:text-[11px]
            sm:tracking-[0.23em]
            md:text-sm
            md:tracking-[0.28em]
          "
        >
          Building Skills. Creating Opportunities.
        </p>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="/contact"
          className="
            mt-9
            inline-flex
            items-center
            gap-3
            rounded-full
            border
            border-blue-400/40
            bg-blue-500/[0.08]
            px-8
            py-3.5
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.2em]
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:border-blue-400/70
            hover:bg-blue-500/[0.15]
            hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]
            sm:px-10
            sm:py-4
            sm:text-[11px]
          "
        >
          Start Your Journey
          <span className="text-blue-400">→</span>
        </a>
      </div>

      {/* Bottom subtle line */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />

    </section>
  );
}