import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface Hero3DCanvasProps {
  isDark: boolean;
  canvasLabel?: string;
  canvasHint?: string;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({
  isDark,
  canvasLabel = 'Modèle 3D interactif · Système NBMP',
  canvasHint = 'Glisser avec la souris ou le doigt',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const sceneRefs = useRef<{
    scene: THREE.Scene;
    coreMat: THREE.MeshPhysicalMaterial;
    wireMat: THREE.LineBasicMaterial;
    ringMats: THREE.MeshStandardMaterial[];
  } | null>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    const refs = sceneRefs.current;
    if (!refs) return;

    const bgHex = isDark ? 0x09090b : 0xf1f5f9;
    refs.scene.background = new THREE.Color(bgHex);
    refs.coreMat.color.setHex(isDark ? 0x1e293b : 0xe2e8f0);
    refs.wireMat.color.setHex(isDark ? 0x60a5fa : 0x2563eb);
    refs.ringMats[0].color.setHex(isDark ? 0x3b82f6 : 0x2563eb);
    refs.ringMats[1].color.setHex(isDark ? 0x94a3b8 : 0x475569);
    refs.ringMats[2].color.setHex(isDark ? 0x60a5fa : 0x1d4ed8);
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 260);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDarkRef.current ? 0x09090b : 0xf1f5f9);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.25, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.4);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // Composite polyhedral architecture + concentric titanium/cobalt orbital rings
    const rig = new THREE.Group();
    scene.add(rig);

    const coreGeo = new THREE.IcosahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x1e293b : 0xe2e8f0,
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.25, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0x60a5fa : 0x2563eb,
      transparent: true,
      opacity: 0.55,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    rig.add(wireMesh);

    const ringGeos = [
      new THREE.TorusGeometry(1.7, 0.042, 20, 72),
      new THREE.TorusGeometry(2.0, 0.03, 18, 72),
      new THREE.TorusGeometry(2.28, 0.024, 16, 72),
    ];
    const ringMats = [
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x3b82f6 : 0x2563eb,
        metalness: 0.88,
        roughness: 0.16,
      }),
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x94a3b8 : 0x475569,
        metalness: 0.48,
        roughness: 0.5,
      }),
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x60a5fa : 0x1d4ed8,
        metalness: 0.92,
        roughness: 0.2,
      }),
    ];

    const rings = ringGeos.map((geo, i) => {
      const m = new THREE.Mesh(geo, ringMats[i]);
      rig.add(m);
      return m;
    });
    rings[0].rotation.set(Math.PI / 5, Math.PI / 6, 0);
    rings[1].rotation.set(-Math.PI / 3, Math.PI / 4, 0);
    rings[2].rotation.set(Math.PI / 2.2, -Math.PI / 5, 0);

    const satGeo = new THREE.OctahedronGeometry(0.088, 0);
    const satRadii = [1.7, 2.0, 2.28];
    for (let i = 0; i < 6; i++) {
      const sat = new THREE.Mesh(satGeo, ringMats[0]);
      const rIdx = i % 3;
      const a = (i * Math.PI) / 3;
      sat.position.set(Math.cos(a) * satRadii[rIdx], Math.sin(a) * satRadii[rIdx], 0);
      rings[rIdx].add(sat);
    }

    sceneRefs.current = { scene, coreMat, wireMat, ringMats };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer / touch drag rotation with inertia
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotX = 0.22;
    let rotY = -0.35;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.008;
      rotY += velY;
      rotX = THREE.MathUtils.clamp(rotX + velX, -1.1, 1.1);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const startTime = performance.now();
    let lastTime = startTime;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.12);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (!prefersReducedMotion) {
        if (!isDragging) {
          rotY += delta * 0.25 + velY;
          rotX = THREE.MathUtils.clamp(rotX + velX, -1.1, 1.1);
          velX *= Math.exp(-5 * delta);
          velY *= Math.exp(-5 * delta);
        }
        rig.rotation.x = THREE.MathUtils.damp(rig.rotation.x, rotX, 6, delta);
        rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, rotY, 6, delta);
        rig.position.y = Math.sin(elapsed * 1.2) * 0.06;
        coreMesh.rotation.y = elapsed * 0.35;
        rings[0].rotation.z += delta * 0.38;
        rings[1].rotation.z -= delta * 0.28;
        rings[2].rotation.z += delta * 0.22;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      satGeo.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
      sceneRefs.current = null;
    };
  }, []);

  return (
    <div className="relative h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-gradient-to-br from-slate-50 to-blue-50/50 dark:from-zinc-900 dark:to-zinc-950 flex flex-col">
      <div
        ref={containerRef}
        aria-label="Scène 3D interactive représentant un noyau algorithmique et orbital"
        className="flex-1 w-full cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="px-4 py-2.5 border-t border-slate-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-zinc-400">
        <span>{canvasLabel}</span>
        <span>{canvasHint}</span>
      </div>
    </div>
  );
};
