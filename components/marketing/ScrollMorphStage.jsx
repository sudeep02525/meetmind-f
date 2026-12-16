"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, FileCheck, FileText, Mic, Play, ShieldCheck, Users } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    key: "record",
    num: "01",
    label: "1. Record Meeting",
    badge: "Live Mic or Upload",
    icon: Mic,
    title: "Speak naturally in Hindi, Marathi, or English",
    line: "Hit record in your browser or upload a call recording. Everyone's consent is confirmed upfront so the team knows minutes are being captured.",
    sampleLabel: "Saved automatically",
    sample: "Meeting audio + 4 participants' consent logged cleanly before transcription.",
    visualTag: "04:12 · Consent confirmed",
  },
  {
    key: "speakers",
    num: "02",
    label: "2. Identify Speakers",
    badge: "Who Said What",
    icon: Users,
    title: "Know exactly who promised what",
    line: "MeetMind separates voices into individual speakers and turns mixed-language talk into clean, readable lines mapped to real teammates.",
    sampleLabel: "Teammate mapping",
    sample: "Link Speaker 1 → Riya and Speaker 2 → Aman with one click.",
    visualTag: "2 Speakers identified",
  },
  {
    key: "verify",
    num: "03",
    label: "3. Check Audio Proof",
    badge: "Zero Guesswork",
    icon: FileCheck,
    title: "Click any decision to hear when it was said",
    line: "Every decision and action item in your draft minutes carries a clickable timestamp and exact quote — nothing is made up.",
    sampleLabel: "Why teams trust it",
    sample: "Anyone can click 03:02 to jump straight to Riya's spoken words.",
    visualTag: "03:02 · Audio verified",
  },
  {
    key: "approve",
    num: "04",
    label: "4. Assign Tasks",
    badge: "Manager Sign-Off",
    icon: CheckCircle2,
    title: "One approval puts tasks on the team board",
    line: "A project manager confirms owners and due dates before tasks go live. One click assigns work cleanly and generates the official MoM PDF.",
    sampleLabel: "Team result",
    sample: "2 tasks pushed to the project board with zero duplicates.",
    visualTag: "Approved · PDF exported",
  },
];

const POINT_COUNT = 324;

function buildTargets() {
  const wave = new Float32Array(POINT_COUNT * 3);
  const rings = new Float32Array(POINT_COUNT * 3);
  const sphere = new Float32Array(POINT_COUNT * 3);
  const grid = new Float32Array(POINT_COUNT * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < POINT_COUNT; i += 1) {
    // 0: Flowing 3D Audio Wave
    const col = i % 36;
    const row = Math.floor(i / 36);
    const nx = col / 35 - 0.5;
    const nz = row / 8 - 0.5;
    wave[i * 3] = nx * 5.6;
    wave[i * 3 + 1] = Math.sin(nx * Math.PI * 3.2) * 0.9 * Math.cos(nz * 1.4);
    wave[i * 3 + 2] = nz * 1.8;

    // 1: Two Separate Speaker Streams
    const ringIdx = i % 2;
    const angle = (Math.floor(i / 2) / (POINT_COUNT / 2)) * Math.PI * 2;
    rings[i * 3] = Math.cos(angle) * 1.85;
    rings[i * 3 + 1] =
      Math.sin(angle) * (ringIdx === 0 ? 1.1 : -1.1) * 0.72 + (ringIdx === 0 ? 0.52 : -0.52);
    rings[i * 3 + 2] = Math.sin(angle * 2) * 0.8;

    // 2: Linked Evidence Sphere
    const yS = 1 - (i / (POINT_COUNT - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - yS * yS));
    const theta = golden * i;
    sphere[i * 3] = Math.cos(theta) * rAtY * 2.0;
    sphere[i * 3 + 1] = yS * 2.0;
    sphere[i * 3 + 2] = Math.sin(theta) * rAtY * 2.0;

    // 3: Structured 3-Column Task Board
    const boardCol = Math.floor(i / 108);
    const idxInCol = i % 108;
    const gx = (idxInCol % 9) - 4;
    const gy = Math.floor(idxInCol / 9) - 5.5;
    grid[i * 3] = (boardCol - 1) * 1.85 + gx * 0.14;
    grid[i * 3 + 1] = -gy * 0.24;
    grid[i * 3 + 2] = (boardCol - 1) * 0.25;
  }

  return [wave, rings, sphere, grid];
}

function StageVisualOverlay({ activeStage }) {
  if (activeStage === 0) {
    return (
      <div className="animate-fadeIn space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#E85D2F]" />
          Recording Meeting Audio · 04:12
        </div>
        <div className="max-w-[270px] rounded-2xl border border-white/20 bg-white/90 px-3.5 py-2.5 text-left text-[11px] text-slate-800 shadow-lg">
          <p className="font-semibold text-[#E85D2F]">Spoken live (hi + en):</p>
          <p className="mt-0.5 italic">
            &ldquo;Login page almost complete hai, Riya Wednesday tak finish karegi.&rdquo;
          </p>
        </div>
      </div>
    );
  }

  if (activeStage === 1) {
    return (
      <div className="animate-fadeIn flex max-w-full flex-col items-start gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E85D2F]" />
          <span>
            <strong>Riya:</strong> &ldquo;Login page almost complete hai…&rdquo;
          </span>
        </div>
        <div className="ml-3 flex items-center gap-2 rounded-xl border border-white/25 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg sm:ml-6">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0D9488]" />
          <span>
            <strong>Aman:</strong> &ldquo;Main QA testing start karunga.&rdquo;
          </span>
        </div>
      </div>
    );
  }

  if (activeStage === 2) {
    return (
      <div className="animate-fadeIn max-w-[290px] rounded-2xl border border-white/25 bg-white/95 p-3.5 text-left text-slate-900 shadow-xl">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-semibold uppercase tracking-[0.12em] text-slate-400">
            Decision in Minutes
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F6F3] px-2 py-0.5 font-mono font-semibold text-[#0D9488]">
            <Play className="h-2.5 w-2.5 fill-current" /> 03:02
          </span>
        </div>
        <p className="mt-1 text-[12px] font-semibold">
          Riya finishes login page by Wednesday
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Linked directly to Riya&apos;s spoken quote
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn flex w-full max-w-[300px] flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-xl border border-emerald-300/40 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg">
        <div>
          <p className="font-semibold">Complete login page</p>
          <p className="text-[10px] text-slate-500">Owner: Riya · Due Wednesday</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          Assigned
        </span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/25 bg-slate-950/80 px-3 py-2 text-[11px] text-white backdrop-blur-md">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Approved by Manager
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#FDBA74]">
          <FileText className="h-3 w-3" /> MoM PDF
        </span>
      </div>
    </div>
  );
}

export default function ScrollMorphStage() {
  const containerRef = useRef(null);
  const canvasHostRef = useRef(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion();

  const [activeStage, setActiveStage] = useState(0);
  const [manualTarget, setManualTarget] = useState(null);

  useGSAP(
    () => {
      if (!containerRef.current) return undefined;

      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top+=72",
        end: "bottom bottom-=80",
        scrub: 0.45,
        onUpdate: (self) => {
          if (manualTarget !== null) return;
          const p = self.progress;
          progressRef.current = p;
          const idx = Math.min(3, Math.floor(p * 3.99));
          setActiveStage((prev) => (prev === idx ? prev : idx));
        },
      });

      return () => trigger.kill();
    },
    { scope: containerRef, dependencies: [manualTarget] }
  );

  useEffect(() => {
    if (manualTarget === null) return undefined;
    const onScroll = () => setManualTarget(null);
    window.addEventListener("wheel", onScroll, { passive: true, once: true });
    window.addEventListener("touchmove", onScroll, { passive: true, once: true });
    return () => {
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
    };
  }, [manualTarget]);

  useEffect(() => {
    const host = canvasHostRef.current;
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
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
    camera.position.set(0, 0.2, 6.8);

    const group = new THREE.Group();
    scene.add(group);

    const shapes = buildTargets();
    const livePos = new Float32Array(shapes[0]);
    const colors = new Float32Array(POINT_COUNT * 3);

    const cOrange = new THREE.Color("#E85D2F");
    const cTeal = new THREE.Color("#0D9488");
    const cWhite = new THREE.Color("#FFFFFF");
    const tmp = new THREE.Color();

    for (let i = 0; i < POINT_COUNT; i += 1) {
      if (i % 3 === 0) tmp.copy(cOrange);
      else if (i % 3 === 1) tmp.copy(cTeal);
      else tmp.copy(cWhite);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(livePos, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.105,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const points = new THREE.Points(geom, mat);
    group.add(points);

    const ringGeom = new THREE.TorusGeometry(2.55, 0.012, 12, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#FFFFFF",
      transparent: true,
      opacity: 0.2,
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.set(Math.PI * 0.4, 0.25, 0);
    group.add(ring);

    const disposables = [geom, mat, ringGeom, ringMat];

    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncSize();

    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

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

    let smoothedP = 0;
    let raf = 0;
    const clock = new THREE.Clock();

    const draw = (t) => {
      const targetP = manualTarget !== null ? manualTarget / 3 : progressRef.current;
      smoothedP += (targetP - smoothedP) * 0.085;

      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;

      const scaled = Math.max(0, Math.min(3, smoothedP * 3));
      const idxA = Math.min(2, Math.floor(scaled));
      const idxB = Math.min(3, idxA + 1);
      const frac = scaled - idxA;
      const smoothFrac = frac * frac * (3 - 2 * frac);

      const arrA = shapes[idxA];
      const arrB = shapes[idxB];
      const posAttr = geom.attributes.position;
      const out = posAttr.array;

      for (let i = 0; i < POINT_COUNT; i += 1) {
        const ix = i * 3;
        const iy = ix + 1;
        const iz = ix + 2;
        const ripple =
          idxA === 0 && !reduced ? Math.sin(arrA[ix] * 1.4 + t * 2.2) * 0.14 * (1 - smoothFrac) : 0;

        out[ix] = arrA[ix] + (arrB[ix] - arrA[ix]) * smoothFrac;
        out[iy] = arrA[iy] + (arrB[iy] - arrA[iy]) * smoothFrac + ripple;
        out[iz] = arrA[iz] + (arrB[iz] - arrA[iz]) * smoothFrac;
      }
      posAttr.needsUpdate = true;

      group.rotation.y = (reduced ? 0.3 : t * 0.25) + smoothedP * 1.8 + pointer.sx * 0.28;
      group.rotation.x = Math.sin(t * 0.35) * 0.1 + pointer.sy * 0.16;
      ring.rotation.z = t * 0.16;

      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      draw(clock.getElapsedTime());
    };

    if (reduced) draw(0.4);
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", syncSize);
      if (observer) observer.disconnect();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [manualTarget, reduced]);

  const stage = STAGES[activeStage] || STAGES[0];
  const StageIcon = stage.icon;

  return (
    <section
      id="how"
      ref={containerRef}
      className="relative mx-auto max-w-[1240px] scroll-mt-16 px-4 py-8 sm:px-6 lg:min-h-[240vh] lg:py-12"
    >
      <div className="lg:sticky lg:top-24">
        <div className="tm-glass-sky relative overflow-hidden rounded-[24px] p-4 sm:rounded-[36px] sm:p-8 lg:p-10">
          {/* Clear User-Friendly Header & Step Tabs */}
          <div className="flex flex-col gap-3 border-b border-slate-900/10 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-800/80">
              How MeetMind Works · Step {stage.num} of 04
            </span>
            <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap">
              {STAGES.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setManualTarget(idx);
                    setActiveStage(idx);
                  }}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:px-3 sm:py-1 ${
                    idx === activeStage
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-white/60 text-slate-800 hover:bg-white/90"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid items-center gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            {/* Left: Real-time 3D Morphing Canvas WITH Clear Real Product UI Overlays */}
            <div className="relative h-[270px] w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-slate-900/90 via-[#132C46] to-[#1C3E5E] shadow-inner sm:h-[360px] sm:rounded-[24px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(232,93,47,0.16),rgba(13,148,136,0.12)_48%,transparent_72%)] blur-2xl"
              />
              <div ref={canvasHostRef} className="absolute inset-0" />

              {/* Overlaid visual product proof so users immediately understand what is happening */}
              <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-white/80">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 backdrop-blur-md">
                    {stage.visualTag}
                  </span>
                  <span className="text-[10px] font-medium text-white/60">
                    Scroll or click step tabs
                  </span>
                </div>

                <div className="flex flex-1 items-center justify-center">
                  <StageVisualOverlay activeStage={activeStage} />
                </div>
              </div>
            </div>

            {/* Right: Plain-English Benefit Explanation */}
            <div className="space-y-4 text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm">
                <StageIcon className="h-3.5 w-3.5 text-[#E85D2F]" />
                {stage.badge}
              </div>

              <h2
                key={stage.title}
                className="font-editorial animate-fadeIn text-[26px] font-normal leading-[1.15] text-slate-900 sm:text-[38px] sm:leading-[1.12]"
              >
                {stage.title}
              </h2>

              <p key={stage.line} className="animate-fadeIn text-[14px] leading-7 text-slate-800/85 sm:text-[15px]">
                {stage.line}
              </p>

              <div className="rounded-2xl border border-white/85 bg-white/90 p-4 shadow-sm backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {stage.sampleLabel}
                </p>
                <p key={stage.sample} className="animate-fadeIn mt-1.5 text-[13px] font-medium text-slate-900">
                  {stage.sample}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {STAGES.map((item, idx) => (
                  <button
                    key={item.key}
                    type="button"
                    aria-label={`Show ${item.label}`}
                    onClick={() => {
                      setManualTarget(idx);
                      setActiveStage(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx <= activeStage ? "bg-[#E85D2F]" : "bg-slate-900/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
