import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

// Canvas colors mirror the --primary, --primary-deep and --foreground tokens (WebGL cannot read oklch).
const ORANGE = 0xf47e00;
const ORANGE_DEEP = 0xc85f00;
const INK = 0x1a1a1a;

/** A slowly turning brain made of connected points. It follows the pointer and the scroll. */
export function Brain3D({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    void import("three").then((THREE) => {
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 640px)").matches;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the rings behind stay as the illustration
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
      camera.position.set(0, 0, 5.2);

      // Round sprite for the points.
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const ctx = sprite.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fill();
      }
      const dot = new THREE.CanvasTexture(sprite);

      // Brain-shaped cloud: an ellipsoid with folds and a central fissure.
      const count = small ? 620 : 980;
      const pts: number[] = [];
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y0 = 1 - (i / (count - 1)) * 2;
        const ring = Math.sqrt(1 - y0 * y0);
        const a = golden * i;
        const x0 = Math.cos(a) * ring;
        const z0 = Math.sin(a) * ring;
        const folds = 1 + 0.07 * Math.sin(9 * x0 + 4 * y0) * Math.sin(8 * z0 - 3 * y0);
        const fissure = y0 > -0.25 ? 1 - 0.2 * Math.exp(-((x0 / 0.13) ** 2)) : 1;
        const flatBase = y0 < -0.55 ? 0.86 : 1;
        const r = 1.35 * folds * fissure;
        pts.push(x0 * r * 1.0, y0 * r * 0.84 * flatBase, z0 * r * 1.22);
      }
      const positions = new Float32Array(pts);

      // Each point links to its nearest neighbours.
      const linePts: number[] = [];
      for (let i = 0; i < count; i++) {
        const ax = pts[i * 3] ?? 0;
        const ay = pts[i * 3 + 1] ?? 0;
        const az = pts[i * 3 + 2] ?? 0;
        let b1 = -1;
        let b2 = -1;
        let d1 = Infinity;
        let d2 = Infinity;
        for (let j = 0; j < count; j++) {
          if (j === i) continue;
          const dx = ax - (pts[j * 3] ?? 0);
          const dy = ay - (pts[j * 3 + 1] ?? 0);
          const dz = az - (pts[j * 3 + 2] ?? 0);
          const d = dx * dx + dy * dy + dz * dz;
          if (d < d1) {
            d2 = d1;
            b2 = b1;
            d1 = d;
            b1 = j;
          } else if (d < d2) {
            d2 = d;
            b2 = j;
          }
        }
        for (const b of [b1, b2]) {
          if (b > i) {
            linePts.push(ax, ay, az, pts[b * 3] ?? 0, pts[b * 3 + 1] ?? 0, pts[b * 3 + 2] ?? 0);
          }
        }
      }

      const group = new THREE.Group();
      scene.add(group);

      const cloudGeo = new THREE.BufferGeometry();
      cloudGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const cloudMat = new THREE.PointsMaterial({
        color: INK,
        size: 0.034,
        map: dot,
        alphaTest: 0.4,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
      });
      group.add(new THREE.Points(cloudGeo, cloudMat));

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linePts), 3));
      const lineMat = new THREE.LineBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.38 });
      group.add(new THREE.LineSegments(lineGeo, lineMat));

      // Three sets of bright nodes that pulse out of phase, like signals firing.
      const sparkMats: import("three").PointsMaterial[] = [];
      const sparkGeos: import("three").BufferGeometry[] = [];
      for (let s = 0; s < 3; s++) {
        const arr: number[] = [];
        for (let i = s * 5; i < count; i += 17) {
          arr.push(pts[i * 3] ?? 0, pts[i * 3 + 1] ?? 0, pts[i * 3 + 2] ?? 0);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(arr), 3));
        const mat = new THREE.PointsMaterial({
          color: s === 1 ? ORANGE_DEEP : ORANGE,
          size: 0.1,
          map: dot,
          alphaTest: 0.05,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        });
        sparkMats.push(mat);
        sparkGeos.push(geo);
        group.add(new THREE.Points(geo, mat));
      }

      const pointer = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.x = e.clientX / window.innerWidth - 0.5;
        pointer.y = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 0.9 ? 6.2 : 5.2;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      let visible = true;
      const io = new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      });
      io.observe(host);

      let raf = 0;
      let tiltX = 0;
      let tiltY = 0;
      const start = performance.now();
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = (now - start) / 1000;
        const scroll = window.scrollY;
        tiltX += (pointer.y * 0.5 - tiltX) * 0.05;
        tiltY += (pointer.x * 0.8 - tiltY) * 0.05;
        group.rotation.y = (reduce ? 0.6 : t * 0.18) + tiltY + scroll * 0.0016;
        group.rotation.x = 0.18 + tiltX + Math.min(scroll * 0.0004, 0.35);
        const breathe = reduce ? 1 : 1 + Math.sin(t * 1.1) * 0.012;
        group.scale.setScalar(breathe);
        sparkMats.forEach((m, i) => {
          m.opacity = reduce ? 0.8 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 2.1));
          m.size = 0.07 + 0.05 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 2.1));
        });
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        cloudGeo.dispose();
        cloudMat.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        sparkGeos.forEach((g) => g.dispose());
        sparkMats.forEach((m) => m.dispose());
        dot.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={cn("size-full", className)} />;
}
