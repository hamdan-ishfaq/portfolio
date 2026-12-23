'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';

const K = 8;

const VERTEX = /* glsl */ `
  attribute float aGlow;
  attribute float aSize;
  uniform float uPixelRatio;
  varying float vGlow;
  void main() {
    vGlow = aGlow;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (aSize + aGlow * 7.0) * uPixelRatio * (7.5 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uSignal;
  uniform float uInkAlpha;
  varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.32, d);
    vec3 color = mix(uInk, uSignal, vGlow);
    float alpha = edge * mix(uInkAlpha, 1.0, vGlow);
    gl_FragColor = vec4(color, alpha);
  }
`;

/** Seeded RNG so the cloud has the same shape on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** Topic clusters (GDPR, BDSG, AI Act, contracts…) as gaussian blobs in 3D. */
function buildCloud(count: number) {
  const rand = rng(7);
  const gauss = () => {
    const u = Math.max(rand(), 1e-6);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const centres = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2;
    return [Math.cos(a) * 2.1, (rand() - 0.5) * 1.8, Math.sin(a) * 2.1];
  });
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const c = centres[i % centres.length];
    const spread = 0.38 + rand() * 0.35;
    positions[i * 3] = c[0] + gauss() * spread;
    positions[i * 3 + 1] = c[1] + gauss() * spread * 0.8;
    positions[i * 3 + 2] = c[2] + gauss() * spread;
    sizes[i] = 2.4 + rand() * 2.6;
  }
  return { positions, sizes };
}

/**
 * Shader colours are written straight to the canvas, so they are converted back to sRGB;
 * the line material does that conversion itself and takes the plain colour.
 */
function readTheme() {
  const dark = document.documentElement.classList.contains('dark');
  const ink = dark ? '#a9c4f5' : '#3a66c4';
  const signal = dark ? '#7cc4ff' : '#1846d2';
  return {
    ink: new Color(ink).convertLinearToSRGB(),
    inkAlpha: dark ? 0.5 : 0.42,
    signal: new Color(signal).convertLinearToSRGB(),
    wire: new Color(signal),
  };
}

/**
 * Interactive embedding cloud. Pointer position is the query; the K nearest
 * chunks on screen light up and wire to it. With no pointer the query drifts on
 * its own. Renders only while visible, pauses in background tabs, and draws a
 * single static frame for reduced motion.
 */
export default function RetrievalField({ interactive }: { interactive: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 1024;
    const count = small ? 650 : 1400;

    const renderer = new WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'low-power',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    el.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0.3, 7.4);
    camera.lookAt(0, 0, 0);

    const group = new Group();
    group.rotation.x = 0.28;
    scene.add(group);

    const { positions, sizes } = buildCloud(count);
    const glow = new Float32Array(count);
    const target = new Float32Array(count);
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new BufferAttribute(sizes, 1));
    const glowAttr = new BufferAttribute(glow, 1);
    geometry.setAttribute('aGlow', glowAttr);

    const theme = readTheme();
    const material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uPixelRatio: { value: dpr },
        uInk: { value: theme.ink },
        uSignal: { value: theme.signal },
        uInkAlpha: { value: theme.inkAlpha },
      },
    });
    group.add(new Points(geometry, material));

    // K wires from the query to its nearest chunks, in world space.
    const wirePositions = new Float32Array(K * 2 * 3);
    const wireGeometry = new BufferGeometry();
    const wireAttr = new BufferAttribute(wirePositions, 3);
    wireGeometry.setAttribute('position', wireAttr);
    const wireMaterial = new LineBasicMaterial({
      color: theme.wire,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const wires = new LineSegments(wireGeometry, wireMaterial);
    wires.frustumCulled = false;
    scene.add(wires);

    const queryGeometry = new BufferGeometry();
    const queryAttr = new BufferAttribute(new Float32Array(3), 3);
    queryGeometry.setAttribute('position', queryAttr);
    queryGeometry.setAttribute('aSize', new BufferAttribute(new Float32Array([9]), 1));
    queryGeometry.setAttribute('aGlow', new BufferAttribute(new Float32Array([1]), 1));
    const query = new Points(queryGeometry, material);
    query.frustumCulled = false;
    scene.add(query);

    const onTheme = new MutationObserver(() => {
      const next = readTheme();
      material.uniforms.uInk.value = next.ink;
      material.uniforms.uSignal.value = next.signal;
      material.uniforms.uInkAlpha.value = next.inkAlpha;
      wireMaterial.color = next.wire;
      requestFrame();
    });
    onTheme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    let width = 1;
    let height = 1;
    function resize() {
      const rect = el!.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      requestFrame();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(el);

    // Pointer in normalised device coordinates; null when the cursor is away.
    let pointer: { x: number; y: number } | null = null;
    let dragging = false;
    let lastX = 0;
    let spin = 0;
    function onMove(event: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      const inside = Math.abs(x) <= 1.15 && Math.abs(y) <= 1.15;
      pointer = inside ? { x, y } : null;
      if (dragging) {
        spin += (event.clientX - lastX) * 0.00012;
        lastX = event.clientX;
      }
      requestFrame();
    }
    function onDown(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      dragging = true;
      lastX = event.clientX;
    }
    function onUp() {
      dragging = false;
    }
    if (interactive) {
      window.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
    }

    const mvp = new Matrix4();
    const world = new Vector3();
    const queryWorld = new Vector3();
    const best = new Int32Array(K);
    const bestD = new Float32Array(K);
    const screenZ = new Float32Array(count);

    function step(time: number) {
      if (!reduced) {
        group.rotation.y += 0.0009 + spin;
        spin *= 0.94;
      }
      group.updateMatrixWorld();
      mvp
        .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
        .multiply(group.matrixWorld);

      // The query: the cursor, or a slow figure-eight when nobody is pointing.
      const t = time * 0.00018;
      const qx = pointer ? pointer.x : Math.sin(t * 1.7) * 0.55;
      const qy = pointer ? pointer.y : Math.sin(t * 2.3) * 0.38;

      for (let k = 0; k < K; k++) {
        best[k] = -1;
        bestD[k] = Infinity;
      }
      const m = mvp.elements;
      const aspect = width / height;
      for (let i = 0; i < count; i++) {
        const x = positions[i * 3];
        const y = positions[i * 3 + 1];
        const z = positions[i * 3 + 2];
        const w = m[3] * x + m[7] * y + m[11] * z + m[15];
        const nx = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
        const ny = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
        screenZ[i] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
        const dx = (nx - qx) * aspect;
        const dy = ny - qy;
        const d = dx * dx + dy * dy;
        if (d < bestD[K - 1]) {
          let k = K - 1;
          while (k > 0 && bestD[k - 1] > d) {
            bestD[k] = bestD[k - 1];
            best[k] = best[k - 1];
            k--;
          }
          bestD[k] = d;
          best[k] = i;
        }
        target[i] = 0;
      }

      let zSum = 0;
      for (let k = 0; k < K; k++) {
        if (best[k] >= 0) {
          target[best[k]] = 1;
          zSum += screenZ[best[k]];
        }
      }
      queryWorld.set(qx, qy, zSum / K).unproject(camera);
      queryAttr.setXYZ(0, queryWorld.x, queryWorld.y, queryWorld.z);
      queryAttr.needsUpdate = true;

      for (let k = 0; k < K; k++) {
        const i = best[k];
        world
          .set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
          .applyMatrix4(group.matrixWorld);
        wirePositions.set(
          [queryWorld.x, queryWorld.y, queryWorld.z, world.x, world.y, world.z],
          k * 6
        );
      }
      wireAttr.needsUpdate = true;

      let moving = false;
      const ease = reduced ? 1 : 0.16;
      for (let i = 0; i < count; i++) {
        const next = glow[i] + (target[i] - glow[i]) * ease;
        if (Math.abs(next - glow[i]) > 0.002) moving = true;
        glow[i] = next;
      }
      glowAttr.needsUpdate = true;

      renderer.render(scene, camera);
      return moving;
    }

    let frame = 0;
    let visible = true;
    let first = true;
    // Frame-time guard: if this device can't hold ~35 fps, drop to 1x pixels and stop
    // the idle drift, so the field only redraws when the pointer moves.
    let lowPower = false;
    let last = 0;
    let slowFrames = 0;
    let sampled = 0;
    function loop(time: number) {
      frame = 0;
      if (last && !lowPower && sampled < 120) {
        sampled++;
        if (time - last > 28) slowFrames++;
        if (sampled === 120 && slowFrames > 60) {
          lowPower = true;
          renderer.setPixelRatio(1);
          material.uniforms.uPixelRatio.value = 1;
          resize();
        }
      }
      last = time;
      const moving = step(time);
      if (first) {
        first = false;
        setReady(true);
      }
      // Reduced motion renders on demand only; otherwise keep drifting while visible.
      if (visible && !document.hidden && ((!reduced && !lowPower) || moving)) {
        frame = requestAnimationFrame(loop);
      }
    }
    function requestFrame() {
      if (!frame && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestFrame();
    });
    visibility.observe(el);
    const onVisibility = () => {
      if (!document.hidden) requestFrame();
    };
    document.addEventListener('visibilitychange', onVisibility);

    resize();

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizeObserver.disconnect();
      onTheme.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      geometry.dispose();
      wireGeometry.dispose();
      queryGeometry.dispose();
      material.dispose();
      wireMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [interactive]);

  return (
    <div
      ref={host}
      className={`absolute inset-0 transition-opacity duration-[1200ms] ease-[var(--ds-ease-out)] ${
        ready ? 'opacity-100' : 'opacity-0'
      } ${interactive ? 'cursor-grab active:cursor-grabbing' : ''}`}
    />
  );
}
