import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface Hero3DCanvasProps {
  isDark: boolean;
}

// Pre-allocated math helpers outside the render loop (zero GC)
const _targetEuler = new THREE.Euler();

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ isDark }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const sceneRefs = useRef<{
    scene: THREE.Scene;
    coreMat: THREE.MeshPhysicalMaterial;
    ringMats: THREE.MeshStandardMaterial[];
    nodeMat: THREE.MeshStandardMaterial;
    wireMat: THREE.LineBasicMaterial;
  } | null>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (!sceneRefs.current) return;
    const { scene, coreMat, ringMats, nodeMat, wireMat } = sceneRefs.current;
    scene.background = new THREE.Color(isDark ? 0x09090b : 0xf1f5f9);
    scene.fog = new THREE.FogExp2(isDark ? 0x09090b : 0xf1f5f9, 0.045);
    coreMat.color.setHex(isDark ? 0x1e293b : 0xe2e8f0);
    ringMats[0].color.setHex(isDark ? 0x3b82f6 : 0x2563eb);
    ringMats[1].color.setHex(isDark ? 0x94a3b8 : 0x475569);
    ringMats[2].color.setHex(isDark ? 0x60a5fa : 0x1d4ed8);
    nodeMat.color.setHex(isDark ? 0x93c5fd : 0x1e40af);
    wireMat.color.setHex(isDark ? 0x60a5fa : 0x2563eb);
  }, [isDark]);

  useEffect(() => {
    const container = mountRef.current;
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

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);

    const scene = new THREE.Scene();
    const initialBg = isDarkRef.current ? 0x09090b : 0xf1f5f9;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 7.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    // Studio reflection environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
    keyLight.position.set(4.5, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.3);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Composite kinetic polyhedral rig (3-12 distinct parts)
    const rigGroup = new THREE.Group();
    scene.add(rigGroup);

    // 1. Primary silhouette: machined icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isDarkRef.current ? 0x1e293b : 0xe2e8f0,
      metalness: 0.72,
      roughness: 0.25,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = !isSoftwareGl;
    rigGroup.add(coreMesh);

    // 2. Geodesic wireframe hull around core
    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.42, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: isDarkRef.current ? 0x60a5fa : 0x2563eb,
      transparent: true,
      opacity: 0.55,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    rigGroup.add(wireMesh);

    // 3. Three interlocking orbital rings with varied roughness & metalness
    const ringGeo1 = new THREE.TorusGeometry(1.92, 0.048, 20, 72);
    const ringGeo2 = new THREE.TorusGeometry(2.26, 0.036, 18, 72);
    const ringGeo3 = new THREE.TorusGeometry(2.58, 0.028, 16, 72);

    const ringMats = [
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x3b82f6 : 0x2563eb,
        metalness: 0.85,
        roughness: 0.18,
      }),
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x94a3b8 : 0x475569,
        metalness: 0.45,
        roughness: 0.52,
      }),
      new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x60a5fa : 0x1d4ed8,
        metalness: 0.9,
        roughness: 0.22,
      }),
    ];

    const ring1 = new THREE.Mesh(ringGeo1, ringMats[0]);
    ring1.rotation.set(Math.PI / 5, Math.PI / 6, 0);
    rigGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo2, ringMats[1]);
    ring2.rotation.set(-Math.PI / 3, Math.PI / 4, 0);
    rigGroup.add(ring2);

    const ring3 = new THREE.Mesh(ringGeo3, ringMats[2]);
    ring3.rotation.set(Math.PI / 2.2, -Math.PI / 5, 0);
    rigGroup.add(ring3);

    // 4. Orbiting satellite nodes attached to the rings
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: isDarkRef.current ? 0x93c5fd : 0x1e40af,
      metalness: 0.65,
      roughness: 0.2,
    });
    const nodes: THREE.Mesh[] = [];
    const ringRadii = [1.92, 2.26, 2.58];
    const parentRings = [ring1, ring2, ring3];

    for (let i = 0; i < 6; i++) {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      const ringIdx = i % 3;
      const angle = (i * Math.PI) / 3;
      const r = ringRadii[ringIdx];
      node.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      parentRings[ringIdx].add(node);
      nodes.push(node);
    }

    // 5. Soft contact shadow disc for grounding
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(64, 64, 6, 64, 64, 62);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.32)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.7,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.45;
    scene.add(shadowPlane);

    sceneRefs.current = { scene, coreMat, ringMats, nodeMat, wireMat };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive pointer/touch drag state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotVelX = 0;
    let rotVelY = 0;
    let targetRotX = 0.18;
    let targetRotY = -0.35;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rotVelY = dx * 0.008;
      rotVelX = dy * 0.008;
      targetRotY += rotVelY;
      targetRotX = THREE.MathUtils.clamp(targetRotX + rotVelX, -1.1, 1.1);
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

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
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (!prefersReducedMotion) {
        if (!isDragging) {
          targetRotY += delta * 0.24 + rotVelY;
          targetRotX = THREE.MathUtils.clamp(targetRotX + rotVelX, -1.1, 1.1);
          rotVelX *= Math.exp(-5 * delta);
          rotVelY *= Math.exp(-5 * delta);
        }

        _targetEuler.set(targetRotX, targetRotY, 0);
        rigGroup.rotation.x = THREE.MathUtils.damp(rigGroup.rotation.x, _targetEuler.x, 7, delta);
        rigGroup.rotation.y = THREE.MathUtils.damp(rigGroup.rotation.y, _targetEuler.y, 7, delta);

        coreMesh.rotation.y = elapsed * 0.28;
        coreMesh.rotation.x = Math.sin(elapsed * 0.45) * 0.15;
        wireMesh.rotation.y = -elapsed * 0.16;

        ring1.rotation.z += delta * 0.35;
        ring2.rotation.z -= delta * 0.25;
        ring3.rotation.z += delta * 0.18;

        rigGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;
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
      domElem.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      ringMats.forEach((m) => m.dispose());
      nodeGeo.dispose();
      nodeMat.dispose();
      shadowTex.dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      envTexture.dispose();
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
      sceneRefs.current = null;
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] cursor-grab active:cursor-grabbing select-none"
      aria-label="Sculpture 3D interactive représentant l'architecture logicielle et graphique"
      role="img"
    />
  );
};
