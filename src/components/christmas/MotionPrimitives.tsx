"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreferences } from "@/lib/preferences";

gsap.registerPlugin(ScrollTrigger);

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  y = 20,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, reducedMotion, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface FloatingIllustrationProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}

export function FloatingIllustration({
  children,
  className = "",
  distance = 8,
  duration = 4.2,
}: FloatingIllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -distance,
        duration,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, ref);

    return () => ctx.revert();
  }, [distance, duration, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
