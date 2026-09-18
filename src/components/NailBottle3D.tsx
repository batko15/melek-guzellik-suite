"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Melek'çe Güzellik — 3D Nagellack-Flakon
 * Schwarzes Glas mit goldenem Flüssigkeitskern, goldene Kappe,
 * schwebende Goldpartikel, frei drehbar (OrbitControls).
 */
export default function NailBottle3D({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // ── Performance: WebGL erst initialisieren, wenn die Sektion sichtbar ist ──
  // (verhindert schweren GL-Start beim Seitenaufruf — Init erst beim Scrollen)
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "150px" },
    );
    io.observe(mount);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      mount.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#BFB8A8;font-family:serif">WebGL wird von diesem Browser nicht unterstützt.</div>';
      return;
    }

    const width = mount.clientWidth || 600;
    const height = mount.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0.6, 0.55, 5.1);

    // ── Environment (Reflexionen für Gold & Glas) ──────────────
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // ── Lichter ────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xfff4dd, 0.35));

    const key = new THREE.DirectionalLight(0xfff2d8, 2.4);
    key.position.set(3.5, 5, 4);
    scene.add(key);

    const rimGold = new THREE.PointLight(0xd4af37, 42, 0, 2);
    rimGold.position.set(-4.2, 2.4, -3.2);
    scene.add(rimGold);

    const fill = new THREE.PointLight(0xffe9c4, 14, 0, 2);
    fill.position.set(-2.4, 1.2, 3.4);
    scene.add(fill);

    // ── Flakon-Gruppe ──────────────────────────────────────────
    const bottle = new THREE.Group();
    scene.add(bottle);

    // Glasprofil (Lathe): runder Boden → Wand → Schulter → Hals
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.62, 0.03),
      new THREE.Vector2(0.78, 0.12),
      new THREE.Vector2(0.86, 0.32),
      new THREE.Vector2(0.88, 0.75),
      new THREE.Vector2(0.88, 1.15),
      new THREE.Vector2(0.86, 1.42),
      new THREE.Vector2(0.74, 1.66),
      new THREE.Vector2(0.5, 1.84),
      new THREE.Vector2(0.34, 1.94),
      new THREE.Vector2(0.32, 2.06),
    ];
    const glassGeo = new THREE.LatheGeometry(profile, 72);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a1f0e,
      metalness: 0,
      roughness: 0.06,
      transmission: 0.92,
      thickness: 1.4,
      ior: 1.52,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.4,
    });
    const glass = new THREE.Mesh(glassGeo, glassMat);
    bottle.add(glass);

    // Goldene Flüssigkeit im Inneren
    const liquidGeo = new THREE.CylinderGeometry(0.78, 0.74, 1.42, 48);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.25,
      roughness: 0.18,
      transmission: 0.55,
      thickness: 1.0,
      ior: 1.4,
      envMapIntensity: 1.1,
    });
    const liquid = new THREE.Mesh(liquidGeo, liquidMat);
    liquid.position.y = 0.76;
    bottle.add(liquid);

    // Goldene Kappe
    const capGeo = new THREE.CylinderGeometry(0.4, 0.44, 0.86, 48, 1);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 1,
      roughness: 0.26,
      envMapIntensity: 1.5,
    });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 2.52;
    bottle.add(cap);

    // Kappe — Ziertring unten
    const ringGeo = new THREE.TorusGeometry(0.42, 0.035, 24, 64);
    const ring = new THREE.Mesh(ringGeo, capMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 2.1;
    bottle.add(ring);

    // Kappe — Abschlusskugel
    const tipGeo = new THREE.SphereGeometry(0.13, 32, 32);
    const tip = new THREE.Mesh(tipGeo, capMat);
    tip.position.y = 3.0;
    bottle.add(tip);

    // Bodenring (Reflexions-Akzent)
    const baseRingGeo = new THREE.TorusGeometry(0.98, 0.02, 16, 72);
    const baseRing = new THREE.Mesh(baseRingGeo, capMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.015;
    bottle.add(baseRing);

    // Weicher Schattenfleck
    const shCanvas = document.createElement("canvas");
    shCanvas.width = 256;
    shCanvas.height = 256;
    const shCtx = shCanvas.getContext("2d")!;
    const grad = shCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(0,0,0,0.55)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    shCtx.fillStyle = grad;
    shCtx.fillRect(0, 0, 256, 256);
    const shTex = new THREE.CanvasTexture(shCanvas);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: shTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.005;
    scene.add(shadow);

    // ── Label (Cinzel-Schrift auf Canvas-Textur) ───────────────
    const addLabel = () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 512;
      const ctx = c.getContext("2d")!;
      ctx.clearRect(0, 0, 1024, 512);
      ctx.textAlign = "center";
      ctx.fillStyle = "#F0DFA6";
      ctx.shadowColor = "rgba(232,201,106,0.9)";
      ctx.shadowBlur = 18;
      ctx.font = "600 110px Cinzel, Georgia, serif";
      ctx.fillText("MELEK'ÇE", 512, 200);
      ctx.font = "400 64px Cinzel, Georgia, serif";
      ctx.fillText("G Ü Z E L L İ K", 512, 300);
      ctx.font = "400 40px Georgia, serif";
      ctx.fillStyle = "#CBB877";
      ctx.fillText("✦  N A I L  A R T I S T  ✦", 512, 392);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const labelGeo = new THREE.CylinderGeometry(
        0.9, 0.9, 0.95, 48, 1, true, -1.05, 2.1
      );
      const labelMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      });
      const label = new THREE.Mesh(labelGeo, labelMat);
      label.position.y = 0.95;
      bottle.add(label);
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(addLabel).catch(addLabel);
    } else {
      addLabel();
    }

    // ── Goldpartikel ───────────────────────────────────────────
    const COUNT = 260;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 1.7 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.75 + 0.6;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe8c96a,
      size: 0.038,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const sparkles = new THREE.Points(pGeo, pMat);
    scene.add(sparkles);

    // ── Positionierung ─────────────────────────────────────────
    bottle.position.y = -1.32;

    // ── Controls ───────────────────────────────────────────────
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.15, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.4;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = Math.PI * 0.15;
    controls.maxPolarAngle = Math.PI * 0.72;

    // ── Resize ─────────────────────────────────────────────────
    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    // ── Animation ──────────────────────────────────────────────
    const clock = new THREE.Clock();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      bottle.position.y = -1.32 + Math.sin(t * 0.9) * 0.045;
      bottle.rotation.y = Math.sin(t * 0.25) * 0.12;
      sparkles.rotation.y = t * 0.05;
      sparkles.position.y = Math.sin(t * 0.5) * 0.08;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[];
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [inView]);

  return (
    <div
      ref={mountRef}
      className={className}
      aria-label="3D Nagellack-Flakon — ziehen zum Drehen"
      role="img"
    >
      {!inView && (
        <div
          className="flex h-full w-full items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#D4AF37]" />
        </div>
      )}
    </div>
  );
}
