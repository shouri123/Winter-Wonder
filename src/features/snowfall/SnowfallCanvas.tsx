"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { useMotionPreferences } from "@/lib/preferences";

const noopSubscribe = () => () => {};

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

function createFlakeTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(250, 251, 248, 0.95)");
  grad.addColorStop(0.45, "rgba(242, 190, 106, 0.35)");
  grad.addColorStop(1, "rgba(10, 19, 36, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);

  return new THREE.CanvasTexture(canvas);
}

export function SnowfallCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, snowEnabled } = useMotionPreferences();
  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    detectWebGLSupport,
    () => false
  );

  useEffect(() => {
    if (reducedMotion || !snowEnabled || !webglSupported) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.PointsMaterial | null = null;
    let texture: THREE.CanvasTexture | null = null;
    let frameId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        70,
        window.innerWidth / window.innerHeight,
        1,
        1000
      );
      camera.position.z = 110;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      const particleCount = window.innerWidth < 768 ? 300 : 700;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const speeds = new Float32Array(particleCount);

      const snowColor = new THREE.Color(0xdae2fa);
      const goldColor = new THREE.Color(0xf2be6a);

      for (let i = 0; i < particleCount; i += 1) {
        const idx = i * 3;
        positions[idx] = (Math.random() - 0.5) * 260;
        positions[idx + 1] = (Math.random() - 0.5) * 220;
        positions[idx + 2] = (Math.random() - 0.5) * 200;
        speeds[i] = Math.random() * 0.14 + 0.05;

        const c = i % 7 === 0 ? goldColor : snowColor;
        colors[idx] = c.r;
        colors[idx + 1] = c.g;
        colors[idx + 2] = c.b;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      texture = createFlakeTexture();
      material = new THREE.PointsMaterial({
        size: 1.15,
        map: texture ?? undefined,
        transparent: true,
        opacity: 0.72,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const handleResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const clock = new THREE.Clock();
      let paused = document.visibilityState !== "visible";

      const renderFrame = () => {
        if (paused || !renderer || !geometry) return;
        frameId = window.requestAnimationFrame(renderFrame);

        const elapsed = clock.getElapsedTime();
        const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;

        for (let i = 0; i < particleCount; i += 1) {
          const idx = i * 3;
          arr[idx + 1] -= speeds[i];
          arr[idx] += Math.sin(elapsed * 0.4 + i) * 0.02;

          if (arr[idx + 1] < -110) {
            arr[idx + 1] = 110;
            arr[idx] = (Math.random() - 0.5) * 260;
          }
        }
        attr.needsUpdate = true;
        renderer.render(scene, camera);
      };

      const handleVisibility = () => {
        paused = document.visibilityState !== "visible";
        if (!paused) {
          clock.getDelta();
          frameId = window.requestAnimationFrame(renderFrame);
        } else {
          window.cancelAnimationFrame(frameId);
        }
      };

      window.addEventListener("resize", handleResize);
      document.addEventListener("visibilitychange", handleVisibility);

      if (!paused) {
        frameId = window.requestAnimationFrame(renderFrame);
      }

      return () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibility);
        geometry?.dispose();
        material?.dispose();
        texture?.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      container.dataset.webglFallback = "true";
      return undefined;
    }
  }, [reducedMotion, snowEnabled, webglSupported]);

  if (reducedMotion || !snowEnabled) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-webgl-fallback={!webglSupported ? "true" : "false"}
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {!webglSupported ? (
        <div
          className="h-full w-full opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, rgba(218,226,250,0.4) 1px, transparent 1px), radial-gradient(circle at 75% 40%, rgba(242,190,106,0.38) 1.5px, transparent 1.5px)",
            backgroundSize: "140px 140px, 220px 220px",
          }}
        />
      ) : null}
    </div>
  );
}
