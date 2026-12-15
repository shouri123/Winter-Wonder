"use client";

import React, { useEffect, useRef } from "react";

interface HeroSnowOverlayProps {
  active: boolean;
}

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  color: string;
  glow: boolean;
}

const FLAKE_PALETTE = [
  "rgba(255, 255, 255, 0.92)",
  "rgba(255, 255, 255, 0.85)",
  "rgba(150, 182, 212, 0.72)",
  "rgba(168, 196, 222, 0.65)",
  "rgba(217, 164, 65, 0.48)",
] as const;

export function HeroSnowOverlay({ active }: HeroSnowOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return undefined;

    let width = canvas.clientWidth || 1280;
    let height = canvas.clientHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let flakes: Flake[] = [];
    let frameId = 0;
    let isVisible = document.visibilityState === "visible";
    let isInViewport = true;
    let lastTime = performance.now();

    const buildFlakes = (w: number, h: number): Flake[] => {
      const count = w < 640 ? 55 : 115;
      const list: Flake[] = [];
      for (let i = 0; i < count; i += 1) {
        const isSmall = i % 3 === 0;
        const radius = isSmall
          ? 1.1 + Math.random() * 0.9
          : 1.8 + Math.random() * 1.7;
        const paletteIndex =
          i % 11 === 0 ? 4 : i % 3 === 0 ? 2 : i % 5 === 0 ? 3 : i % 2;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius,
          speedY: 16 + Math.random() * 26,
          driftAmp: 8 + Math.random() * 16,
          driftFreq: 0.4 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          color: FLAKE_PALETTE[paletteIndex],
          glow: paletteIndex <= 1,
        });
      }
      return list;
    };

    const resize = () => {
      const nextWidth = Math.max(1, canvas.clientWidth || 1);
      const nextHeight = Math.max(1, canvas.clientHeight || 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(nextWidth * dpr);
      canvas.height = Math.round(nextHeight * dpr);

      if (flakes.length === 0 || Math.abs(nextWidth - width) > 80) {
        flakes = buildFlakes(nextWidth, nextHeight);
      } else {
        const scaleX = nextWidth / width;
        const scaleY = nextHeight / height;
        flakes = flakes.map((f) => ({
          ...f,
          x: f.x * scaleX,
          y: f.y * scaleY,
        }));
      }
      width = nextWidth;
      height = nextHeight;
    };

    resize();

    const drawFrame = (now: number) => {
      if (!ctx || !isVisible || !isInViewport) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        const sway =
          Math.sin(elapsed * flake.driftFreq + flake.phase) * flake.driftAmp * dt;
        flake.x += sway;

        if (flake.y - flake.radius > height) {
          flake.y = -flake.radius * 2;
          flake.x = Math.random() * width;
        }
        if (flake.x < -flake.radius * 2) {
          flake.x = width + flake.radius;
        } else if (flake.x > width + flake.radius * 2) {
          flake.x = -flake.radius;
        }

        if (flake.glow) {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius + 0.9, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(176, 198, 220, 0.34)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = flake.color;
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (frameId || !isVisible || !isInViewport) return;
      lastTime = performance.now();
      frameId = window.requestAnimationFrame(drawFrame);
    };

    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
      if (isVisible && isInViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isInViewport = entries[0]?.isIntersecting ?? true;
          if (isVisible && isInViewport) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(canvas);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    startLoop();

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", handleVisibility);
      resizeObserver?.disconnect();
      if (!resizeObserver) {
        window.removeEventListener("resize", resize);
      }
      intersectionObserver?.disconnect();
    };
  }, [active]);

  if (!active) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-snow-canvas"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}

