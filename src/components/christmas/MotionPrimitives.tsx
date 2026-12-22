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
  xDistance?: number;
  rotate?: number;
  duration?: number;
  delay?: number;
}

export function FloatingIllustration({
  children,
  className = "",
  distance = 8,
  xDistance = 0,
  rotate = 0,
  duration = 4.2,
  delay = 0,
}: FloatingIllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -distance,
        x: xDistance,
        rotation: rotate,
        duration,
        delay,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, ref);

    return () => ctx.revert();
  }, [delay, distance, duration, reducedMotion, rotate, xDistance]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

interface GentleSwayProps {
  children: React.ReactNode;
  className?: string;
  degrees?: number;
  duration?: number;
  delay?: number;
  origin?: string;
}

export function GentleSway({
  children,
  className = "",
  degrees = 2.2,
  duration = 4.4,
  delay = 0,
  origin = "50% 90%",
}: GentleSwayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { rotation: -degrees, transformOrigin: origin },
        {
          rotation: degrees,
          transformOrigin: origin,
          duration,
          delay,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [degrees, delay, duration, origin, reducedMotion]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

interface AnimatedAssetProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
  immediate?: boolean;
}

export function AnimatedAsset({
  children,
  className = "",
  delay = 0,
  y = 22,
  scale = 0.94,
  duration = 0.85,
  immediate = false,
}: AnimatedAssetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, scale },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration,
          delay,
          ease: "back.out(1.25)",
          clearProps: "transform,opacity",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
              }),
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, duration, immediate, reducedMotion, scale, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxFloatProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
}

export function ParallaxFloat({
  children,
  className = "",
  yOffset = 20,
}: ParallaxFloatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: yOffset,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, yOffset]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

interface StaggerChildrenProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
}

export function StaggerChildren({
  children,
  className = "",
  stagger = 0.08,
  y = 18,
  delay = 0,
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;
    const items = Array.from(el.children);
    if (items.length === 0) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay,
          stagger,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, reducedMotion, stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
