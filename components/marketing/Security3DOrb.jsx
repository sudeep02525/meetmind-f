"use client";

// 1. external libraries
import { useEffect, useRef } from "react";
import * as THREE from "three";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

/**
 * Interactive 3D golden-amber & cyan glowing constellation sphere for the Dark Privacy Band.
 */
export default function Security3DOrb({ containerRef }) {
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
    camera.position.set(0, 0, 7.2);

    const group = new THREE.Group();
    scene.add(group);

    // Fibonacci sphere points in warm orange/gold + cyan
    const count = 260;
    const radius = 2.05;
    const pts = [];
    const ptPositions = new Float32Array(count * 3);
    const ptColors = new Float32Array(count * 3);
    const cOrange = new THREE.Color("#FB923C");
    const cGold = new THREE.Color("#FDE68A");
    const cCyan = new THREE.Color("#38BDF8");
    const tmp = new THREE.Color();

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY * radius;
      const py = y * radius;
      const z = Math.sin(theta) * rAtY * radius;

      pts.push(new THREE.Vector3(x, py, z));
      ptPositions[i * 3] = x;
      ptPositions[i * 3 + 1] = py;
      ptPositions[i * 3 + 2] = z;

      if (i % 5 === 0) tmp.copy(cCyan);
      else tmp.copy(cOrange).lerp(cGold, (i % 7) / 7);
      ptColors[i * 3] = tmp.r;
      ptColors[i * 3 + 1] = tmp.g;
      ptColors[i * 3 + 2] = tmp.b;
    }

    const ptGeom = new THREE.BufferGeometry();
    ptGeom.setAttribute("position", new THREE.BufferAttribute(ptPositions, 3));
    ptGeom.setAttribute("color", new THREE.BufferAttribute(ptColors, 3));
    const ptMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
      depthWrite: false,
    });
    group.add(new THREE.Points(ptGeom, ptMat));

    // Connect nearby constellation nodes
    const lineCoords = [];
    for (let i = 0; i < count; i += 1) {
      let connections = 0;
      for (let j = i + 1; j < count && connections < 3; j += 1) {
        if (pts[i].distanceTo(pts[j]) < 0.76) {
          lineCoords.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          connections += 1;
        }
      }
    }
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute("position", new THREE.Float32BufferAttribute(lineCoords, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: "#F97316",
      transparent: true,
      opacity: 0.24,
    });
    group.add(new THREE.LineSegments(lineGeom, lineMat));

    // Soft outer orbital halo ring
    const haloGeom = new THREE.TorusGeometry(2.55, 0.012, 12, 96);
    const haloMat = new THREE.MeshBasicMaterial({
      color: "#38BDF8",
      transparent: true,
      opacity: 0.22,
    });
    const halo = new THREE.Mesh(haloGeom, haloMat);
    halo.rotation.set(Math.PI * 0.36, 0.38, 0);
    group.add(halo);

    const disposables = [ptGeom, ptMat, lineGeom, lineMat, haloGeom, haloMat];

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
      target.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      target.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    listenEl.addEventListener("pointermove", onMove, { passive: true });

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

    let raf = 0;
    const clock = new THREE.Clock();

    const renderFrame = (t) => {
      smooth.x += (target.x - smooth.x) * 0.05;
      smooth.y += (target.y - smooth.y) * 0.05;

      group.rotation.y = t * 0.18 + smooth.x * 0.55;
      group.rotation.x = Math.sin(t * 0.3) * 0.14 + smooth.y * 0.32;
      halo.rotation.z = t * 0.16;

      renderer.render(scene, camera);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      renderFrame(clock.getElapsedTime());
    };

    if (reduced) renderFrame(0.5);
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      listenEl.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", syncSize);
      if (observer) observer.disconnect();
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [containerRef, reduced]);

  return <div ref={hostRef} aria-hidden="true" className="h-full w-full" />;
}
