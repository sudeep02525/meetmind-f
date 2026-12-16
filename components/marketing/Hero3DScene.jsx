"use client";

// 1. external libraries
import { useEffect, useRef } from "react";
import * as THREE from "three";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

/**
 * Silky Three.js 3D flowing acoustic ribbon waves along the lower Hero horizon.
 * Keeps the headline area completely clean while pulsing smoothly to cursor movement.
 */
export default function Hero3DScene({ containerRef }) {
  const hostRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0.25, 8.6);

    const root = new THREE.Group();
    // Keep waves framed cleanly in the lower half below the headline
    root.position.y = -1.35;
    scene.add(root);

    const disposables = [];
    const SEGMENTS = 140;

    const strandConfigs = [
      { color: "#FFFFFF", opacity: 0.7, amp: 0.42, freq: 1.5, speed: 1.35, z: 0.0, yOff: 0.15, phase: 0.0 },
      { color: "#FDBA74", opacity: 0.55, amp: 0.34, freq: 2.05, speed: 1.65, z: -0.35, yOff: 0.05, phase: 1.1 },
      { color: "#0D9488", opacity: 0.38, amp: 0.3, freq: 1.75, speed: -1.15, z: -0.7, yOff: -0.08, phase: 2.2 },
      { color: "#FFFFFF", opacity: 0.42, amp: 0.26, freq: 2.45, speed: 1.9, z: -1.05, yOff: -0.18, phase: 3.3 },
      { color: "#E85D2F", opacity: 0.32, amp: 0.22, freq: 1.3, speed: -0.95, z: -1.4, yOff: -0.25, phase: 4.1 },
    ];

    const strands = strandConfigs.map((cfg) => {
      const positions = new Float32Array((SEGMENTS + 1) * 3);
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const line = new THREE.Line(geom, mat);
      root.add(line);
      disposables.push(geom, mat);
      return { cfg, geom, positions };
    });

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncSize();

    const target = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    const listenEl = containerRef?.current || window;

    const onMove = (e) => {
      const rect = (containerRef?.current || host).getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    listenEl.addEventListener("pointermove", onMove, { passive: true });
    listenEl.addEventListener("pointerleave", onLeave, { passive: true });

    let inView = true;
    let tabVisible = typeof document !== "undefined" ? !document.hidden : true;
    let observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = Boolean(entry?.isIntersecting);
        },
        { threshold: 0 }
      );
      observer.observe(host);
    }
    const onVis = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", syncSize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const draw = (t) => {
      smooth.x += (target.x - smooth.x) * 0.05;
      smooth.y += (target.y - smooth.y) * 0.05;

      const span = 15.5;
      const pointerXWorld = smooth.x * (span * 0.42);

      for (const { cfg, geom, positions } of strands) {
        for (let i = 0; i <= SEGMENTS; i += 1) {
          const u = i / SEGMENTS;
          const x = (u - 0.5) * span;
          const envelope = Math.pow(Math.sin(Math.PI * u), 1.35);

          const distToPointer = Math.abs(x - pointerXWorld);
          const cursorBoost = Math.exp(-(distToPointer * distToPointer) / 4.5) * (0.35 - smooth.y * 0.25);

          const wavePrimary = Math.sin(x * cfg.freq + t * cfg.speed + cfg.phase);
          const waveSecondary = Math.cos(x * (cfg.freq * 0.55) - t * (cfg.speed * 0.6)) * 0.4;
          const y = cfg.yOff + (wavePrimary + waveSecondary) * (cfg.amp + cursorBoost) * envelope;

          positions[i * 3] = x;
          positions[i * 3 + 1] = y;
          positions[i * 3 + 2] = cfg.z + Math.sin(u * Math.PI * 2 + t * 0.6 + cfg.phase) * 0.28;
        }
        geom.attributes.position.needsUpdate = true;
      }

      root.rotation.y = smooth.x * 0.07;
      root.rotation.x = -smooth.y * 0.04;

      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      draw(clock.getElapsedTime());
    };

    if (reduced) draw(0.6);
    else rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      listenEl.removeEventListener("pointermove", onMove);
      listenEl.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", syncSize);
      if (observer) observer.disconnect();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [containerRef, reduced]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
