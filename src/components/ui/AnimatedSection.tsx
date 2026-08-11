"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type AnimationType =
  | "fadeInUp"
  | "fadeInLeft"
  | "fadeInRight"
  | "scaleUp"
  | "blurIn";

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: AnimationType;
  className?: string;
  delay?: number;
}

export default function AnimatedSection({
  children,
  animation = "fadeInUp",
  className = "",
  delay = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // On mobile, keep the element fully interactive.
    if (prefersReducedMotion) {
      gsap.set(element, {
        clearProps: "all",
      });
      return;
    }

    let fromVars: gsap.TweenVars = {};

    switch (animation) {
      case "fadeInUp":
        fromVars = {
          y: 60,
          opacity: 0,
        };
        break;

      case "fadeInLeft":
        fromVars = {
          x: -80,
          opacity: 0,
        };
        break;

      case "fadeInRight":
        fromVars = {
          x: 80,
          opacity: 0,
        };
        break;

      case "scaleUp":
        fromVars = {
          scale: 0.9,
          opacity: 0,
        };
        break;

      case "blurIn":
        fromVars = {
          filter: "blur(12px)",
          opacity: 0,
        };
        break;
    }

    gsap.set(element, fromVars);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        gsap.to(element, {
          x: 0,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          duration: 1,
          delay,
          ease: "power3.out",

          // VERY IMPORTANT:
          // never allow the animation wrapper to block clicks
          onComplete: () => {
            element.style.pointerEvents = "auto";
          },
        });

        observer.disconnect();
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(element);
    };
  }, [animation, delay, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      className={`relative pointer-events-auto ${className}`}
    >
      {children}
    </div>
  );
}