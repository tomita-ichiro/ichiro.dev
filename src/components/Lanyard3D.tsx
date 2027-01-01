// Copyright (c) 2026 Ichiro Tomita (https://ichiro.dev). All Rights Reserved.
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { PROFILE } from '../data/portfolioData';

const SEGMENTS = 7;
const REST_LEN = 0.185;
const RIBBON_SAMPLES = 28;
const RIBBON_HALF_WIDTH = 0.082;

interface Lanyard3DProps {
  isDark: boolean;
  anchorSlotRef: RefObject<HTMLDivElement | null>;
  compact?: boolean;
}

function createRibbonGeometry(): THREE.BufferGeometry {
  const vertexCount = (RIBBON_SAMPLES + 1) * 2;
  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices: number[] = [];

  for (let i = 0; i <= RIBBON_SAMPLES; i++) {
    const t = i / RIBBON_SAMPLES;
    // Map t along X (0..1) and width across Y (0..1) cleanly so ribbon text reads upright
    uvs[i * 4] = t;
    uvs[i * 4 + 1] = 1;
    uvs[i * 4 + 2] = t;
    uvs[i * 4 + 3] = 0;

    if (i < RIBBON_SAMPLES) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function updateRibbonGeometry(geo: THREE.BufferGeometry, curve: THREE.CatmullRomCurve3) {
  const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const side = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, 1);

  for (let i = 0; i <= RIBBON_SAMPLES; i++) {
    const t = i / RIBBON_SAMPLES;
    curve.getPoint(t, pt);
    curve.getTangent(t, tan).normalize();

    side.crossVectors(tan, forward);
    if (side.lengthSq() < 0.0001) {
      side.set(1, 0, 0);
    } else {
      side.normalize();
    }

    const leftIdx = i * 2;
    const rightIdx = leftIdx + 1;
    posAttr.setXYZ(
      leftIdx,
      pt.x - side.x * RIBBON_HALF_WIDTH,
      pt.y - side.y * RIBBON_HALF_WIDTH,
      pt.z - side.z * RIBBON_HALF_WIDTH,
    );
    posAttr.setXYZ(
      rightIdx,
      pt.x + side.x * RIBBON_HALF_WIDTH,
      pt.y + side.y * RIBBON_HALF_WIDTH,
      pt.z + side.z * RIBBON_HALF_WIDTH,
    );
  }
  posAttr.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function drawFrontTexture(photo: HTMLImageElement | null, isDark: boolean): THREE.CanvasTexture {
  const w = 640;
  const h = 920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, isDark ? '#0e1328' : '#101828');
  bg.addColorStop(0.55, '#070a14');
  bg.addColorStop(1, isDark ? '#1e0d20' : '#0b1326');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Corner glows (Dark: Rose Pink + Soft Blue | Light: Ember + Cobalt)
  const topGlow = ctx.createRadialGradient(w * 0.86, h * 0.08, 10, w * 0.86, h * 0.08, 280);
  topGlow.addColorStop(0, isDark ? 'rgba(244, 114, 182, 0.42)' : 'rgba(255, 90, 31, 0.38)');
  topGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, w, h);

  const botGlow = ctx.createRadialGradient(w * 0.14, h * 0.92, 10, w * 0.14, h * 0.92, 300);
  botGlow.addColorStop(0, isDark ? 'rgba(37, 99, 235, 0.42)' : 'rgba(37, 99, 235, 0.38)');
  botGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = botGlow;
  ctx.fillRect(0, 0, w, h);

  // Top slot hole graphic
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 48, 28, 96, 18, 9);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header metadata
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.fillText('ID // IT-2027', 44, 92);

  ctx.fillStyle = isDark ? '#3b82f6' : '#60a5fa';
  ctx.textAlign = 'right';
  ctx.fillText('VERIFIED', w - 44, 92);
  ctx.textAlign = 'left';

  // Portrait Rounded Photo Frame (Pose 1)
  const px = 44;
  const py = 118;
  const pw = w - 88;
  const ph = 540;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 26);
  ctx.clip();

  ctx.fillStyle = '#0d1522';
  ctx.fillRect(px, py, pw, ph);

  if (photo && photo.complete && photo.naturalWidth > 0) {
    const imgRatio = photo.naturalWidth / photo.naturalHeight;
    const boxRatio = pw / ph;
    let dw = pw;
    let dh = ph;
    let dx = px;
    let dy = py;
    if (imgRatio > boxRatio) {
      dw = ph * imgRatio;
      dx = px - (dw - pw) / 2;
    } else {
      dh = pw / imgRatio;
      dy = py - (dh - ph) * 0.1;
    }
    ctx.drawImage(photo, dx, dy, dw, dh);
  }

  const vig = ctx.createLinearGradient(0, py + ph * 0.65, 0, py + ph);
  vig.addColorStop(0, 'transparent');
  vig.addColorStop(1, 'rgba(5, 8, 15, 0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(px, py, pw, ph);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 26);
  ctx.stroke();

  // Name & Role
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px "Syne", sans-serif';
  ctx.fillText('ICHIRO TOMITA', 44, 728);

  ctx.fillStyle = isDark ? '#f472b6' : '#ff8247';
  ctx.font = '600 21px "JetBrains Mono", monospace';
  ctx.fillText('AI AUTOMATION · BACKEND · OT SEC', 44, 766);

  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(44, 804);
  ctx.lineTo(w - 44, 804);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '500 19px "JetBrains Mono", monospace';
  ctx.fillText('UITM · PETRONAS PESP', 44, 854);

  ctx.fillStyle = isDark ? '#3b82f6' : '#60a5fa';
  ctx.textAlign = 'right';
  ctx.fillText('ICHIRO.DEV', w - 44, 854);
  ctx.textAlign = 'left';

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 36);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function drawBackTexture(isDark: boolean): THREE.CanvasTexture {
  const w = 640;
  const h = 920;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#090d1a');
  bg.addColorStop(1, isDark ? '#1a0c1e' : '#0a1428');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const cx = w / 2;
  const cy = h * 0.36;
  const grad = ctx.createLinearGradient(cx - 80, cy - 80, cx + 80, cy + 80);
  grad.addColorStop(0, isDark ? '#2563eb' : '#2563eb');
  grad.addColorStop(1, isDark ? '#ec4899' : '#ff5a1f');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 86, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 72px "Syne", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IT', cx, cy + 4);

  ctx.font = '800 42px "Syne", sans-serif';
  ctx.fillText('ICHIRO.DEV', cx, cy + 150);

  ctx.fillStyle = isDark ? '#3b82f6' : '#60a5fa';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText('AI AUTOMATION · BACKEND · OT SECURITY', cx, cy + 205);

  ctx.fillStyle = 'rgba(255,255,255,0.62)';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('GITHUB.COM/TOMITA-ICHIRO', cx, cy + 265);
  ctx.fillText('LINKEDIN.COM/IN/ICHIROTOMITA', cx, cy + 300);
  ctx.fillText('SELANGOR, MALAYSIA', cx, cy + 335);

  ctx.fillStyle = 'rgba(255,255,255,0.38)';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('© 2026–2027 ICHIRO TOMITA · ALL RIGHTS RESERVED', cx, h - 58);

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 36);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function drawStrapTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, isDark ? '#1d4ed8' : '#1e3a8a');
  grad.addColorStop(0.5, isDark ? '#2563eb' : '#2563eb');
  grad.addColorStop(1, isDark ? '#be185d' : '#c2410c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle top/bottom woven trim borders
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(0, 8, 512, 4);
  ctx.fillRect(0, 116, 512, 4);

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ICHIRO TOMITA  //  2027', 256, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function InteractiveBadgeScene({
  isDark,
  anchorSlotRef,
  compact = false,
}: {
  isDark: boolean;
  anchorSlotRef: RefObject<HTMLDivElement | null>;
  compact?: boolean;
}) {
  const { camera, gl, viewport } = useThree();
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const draggingRef = useRef(false);
  const hoveredRef = useRef(false);
  const pointerNdcRef = useRef(new THREE.Vector2());

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setPhoto(img);
    img.src = PROFILE.portraits.lanyard;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setFontsLoaded(true));
    } else {
      setFontsLoaded(true);
    }
  }, []);

  useEffect(() => {
    document.body.style.cursor = dragging ? 'grabbing' : hovered ? 'grab' : 'auto';
    document.body.style.userSelect = dragging ? 'none' : '';
    return () => {
      document.body.style.cursor = 'auto';
      document.body.style.userSelect = '';
    };
  }, [dragging, hovered]);

  const frontTex = useMemo(() => drawFrontTexture(photo, isDark), [photo, isDark, fontsLoaded]);
  const backTex = useMemo(() => drawBackTexture(isDark), [isDark, fontsLoaded]);
  const strapTex = useMemo(() => drawStrapTexture(isDark), [isDark, fontsLoaded]);

  useEffect(() => () => frontTex.dispose(), [frontTex]);
  useEffect(() => () => backTex.dispose(), [backTex]);
  useEffect(() => () => strapTex.dispose(), [strapTex]);

  // Dynamic anchor synced directly to the right-column slot inside the oversized full-section canvas
  const anchorRef = useRef(new THREE.Vector3(2.0, 2.25, 0));
  const initializedRef = useRef(false);

  const nodesRef = useRef<THREE.Vector3[]>(
    Array.from({ length: SEGMENTS }, (_, i) => new THREE.Vector3(2.0, 2.25 - i * REST_LEN, 0)),
  );
  const prevNodesRef = useRef<THREE.Vector3[]>(
    Array.from({ length: SEGMENTS }, (_, i) => new THREE.Vector3(2.0, 2.25 - i * REST_LEN, 0)),
  );

  const cardGroupRef = useRef<THREE.Group>(null);
  const strapMeshRef = useRef<THREE.Mesh>(null);
  const dragOffsetRef = useRef(new THREE.Vector3());
  const spinYRef = useRef(0);
  const spinVelRef = useRef(0.014);
  const lastDragXRef = useRef(0);
  const targetPointRef = useRef(new THREE.Vector3());
  const rayPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  const ribbonGeo = useMemo(() => {
    const geo = createRibbonGeometry();
    const curve = new THREE.CatmullRomCurve3(nodesRef.current);
    updateRibbonGeometry(geo, curve);
    return geo;
  }, []);
  useEffect(() => () => ribbonGeo.dispose(), [ribbonGeo]);

  // Exact pixel-accurate canvas raycast on window events (0.0px offset + click-through everywhere outside the card!)
  useEffect(() => {
    const computeNdc = (clientX: number, clientY: number) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: ((clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((clientY - rect.top) / rect.height) * 2 - 1),
        inside:
          clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom,
      };
    };

    const hitTestCard = (ndcX: number, ndcY: number) => {
      if (!cardGroupRef.current) return null;
      pointerNdcRef.current.set(ndcX, ndcY);
      raycaster.setFromCamera(pointerNdcRef.current, camera);
      const hits = raycaster.intersectObject(cardGroupRef.current, true);
      return hits.length > 0 ? hits[0] : null;
    };

    const onPointerMove = (ev: PointerEvent) => {
      const ndc = computeNdc(ev.clientX, ev.clientY);
      if (!ndc) return;
      pointerNdcRef.current.set(ndc.x, ndc.y);

      if (draggingRef.current) return;

      if (!ndc.inside) {
        if (hoveredRef.current) {
          hoveredRef.current = false;
          setHovered(false);
        }
        return;
      }

      const hit = hitTestCard(ndc.x, ndc.y);
      const isHit = Boolean(hit);
      if (isHit !== hoveredRef.current) {
        hoveredRef.current = isHit;
        setHovered(isHit);
      }
    };

    const onPointerDown = (ev: PointerEvent) => {
      if (ev.button !== 0) return;
      const ndc = computeNdc(ev.clientX, ev.clientY);
      if (!ndc || !ndc.inside) return;

      const hit = hitTestCard(ndc.x, ndc.y);
      if (!hit) return;

      // Prevent text selection underneath only when directly grabbing the 3D badge!
      ev.preventDefault();
      const tip = nodesRef.current[SEGMENTS - 1];
      dragOffsetRef.current.copy(tip).sub(hit.point);
      lastDragXRef.current = hit.point.x;
      draggingRef.current = true;
      setDragging(true);
    };

    const onPointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setDragging(false);
    };

    const onTouchMove = (ev: TouchEvent) => {
      if (draggingRef.current) ev.preventDefault();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [camera, gl, raycaster]);

  const effectiveRestLen = compact ? 0.21 : REST_LEN;
  const badgeScale = compact ? Math.min(0.76, Math.max(0.56, (viewport.width * 0.56) / 1.66)) : 0.65;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.032);
    const nodes = nodesRef.current;
    const prev = prevNodesRef.current;

    // 0. Sync anchor cleanly with the layout placeholder inside the canvas
    if (anchorSlotRef.current) {
      const canvasRect = gl.domElement.getBoundingClientRect();
      const slotRect = anchorSlotRef.current.getBoundingClientRect();
      if (canvasRect.width > 10 && canvasRect.height > 10 && slotRect.width > 10) {
        const normX = (slotRect.left + slotRect.width / 2 - canvasRect.left) / canvasRect.width;
        const normTopY = (slotRect.top - canvasRect.top) / canvasRect.height;
        const worldX = (normX - 0.5) * viewport.width;
        const worldY = (0.5 - normTopY) * viewport.height + (compact ? -0.04 : 0.85);
        anchorRef.current.set(worldX, worldY, 0);

        if (!initializedRef.current) {
          initializedRef.current = true;
          for (let i = 0; i < SEGMENTS; i++) {
            nodes[i].set(worldX, worldY - i * effectiveRestLen, 0);
            prev[i].set(worldX, worldY - i * effectiveRestLen, 0);
          }
        }
      }
    }

    const anchor = anchorRef.current;

    // 1. Verlet integration with natural gravity & soft air damping
    const damping = 0.974;
    const gravity = -24;

    for (let i = 1; i < SEGMENTS; i++) {
      const curr = nodes[i];
      const old = prev[i];
      const vx = (curr.x - old.x) * damping;
      const vy = (curr.y - old.y) * damping;
      const vz = (curr.z - old.z) * damping;
      old.copy(curr);
      curr.x += vx;
      curr.y += vy + gravity * dt * dt;
      curr.z += vz;
    }

    // 2. Smooth 3D drag across entire section — including lifting UP above the card!
    if (draggingRef.current) {
      raycaster.setFromCamera(pointerNdcRef.current, camera);
      raycaster.ray.intersectPlane(rayPlane, targetPointRef.current);
      const desired = targetPointRef.current.clone().add(dragOffsetRef.current);

      // Safe bounds inside canvas so the card NEVER clips on ANY side
      const halfCardW = 0.86 * badgeScale;
      const cardBottomDrop = 2.48 * badgeScale;
      const maxX = Math.max(0.6, viewport.width / 2 - halfCardW - 0.12);
      const minY = -viewport.height / 2 + cardBottomDrop + 0.12;
      const maxY = viewport.height / 2 - 0.2;
      desired.x = THREE.MathUtils.clamp(desired.x, -maxX, maxX);
      desired.y = THREE.MathUtils.clamp(desired.y, minY, maxY);
      desired.z = 0.35;

      const tip = nodes[SEGMENTS - 1];
      const dx = desired.x - lastDragXRef.current;
      spinVelRef.current = THREE.MathUtils.lerp(spinVelRef.current, dx * 3.1, 0.32);
      lastDragXRef.current = desired.x;

      tip.lerp(desired, 0.52);

      // When lifted upward past anchor, keep intermediate ribbon smoothly curved (never kinked straight)
      if (tip.y > anchor.y - 0.35) {
        const bendDir = tip.x >= anchor.x ? 1 : -1;
        for (let i = 1; i < SEGMENTS - 1; i++) {
          nodes[i].x += bendDir * 0.008;
        }
      }
    } else {
      const t = state.clock.getElapsedTime();
      nodes[SEGMENTS - 1].x += Math.sin(t * 1.15) * 0.0012;
      const normalized = Math.atan2(Math.sin(spinYRef.current), Math.cos(spinYRef.current));
      spinVelRef.current += -normalized * 0.045;
      spinVelRef.current *= 0.94;
    }

    // 3. Distance constraints (non-stretchy woven lanyard ribbon; allows swinging up & all around freely)
    for (let iter = 0; iter < 14; iter++) {
      nodes[0].copy(anchor);
      for (let i = 0; i < SEGMENTS - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const diff = b.clone().sub(a);
        const dist = diff.length() || 0.0001;
        const err = (dist - effectiveRestLen) / dist;
        if (i === 0) {
          b.addScaledVector(diff, -err);
        } else {
          a.addScaledVector(diff, err * 0.5);
          b.addScaledVector(diff, -err * 0.5);
        }
      }
    }

    // 4. Update curved flat woven lanyard ribbon in-place
    if (strapMeshRef.current) {
      const curve = new THREE.CatmullRomCurve3(nodes);
      updateRibbonGeometry(ribbonGeo, curve);
    }

    // 5. Align 3D card mesh to rope tip tangent + spin physics
    if (cardGroupRef.current) {
      const tip = nodes[SEGMENTS - 1];
      const beforeTip = nodes[SEGMENTS - 2];
      const dir = tip.clone().sub(beforeTip).normalize();

      cardGroupRef.current.position.copy(tip);
      // Keep card gracefully upright even if lifted above anchor while still responding to swing
      const rawSwingZ = Math.atan2(dir.x, -dir.y);
      const clampedSwingZ = THREE.MathUtils.clamp(rawSwingZ, -0.78, 0.78);
      const swingX = THREE.MathUtils.clamp(Math.atan2(dir.z, -dir.y), -0.45, 0.45);

      spinYRef.current += spinVelRef.current * dt * 10;
      const hoverTiltX = !draggingRef.current && hoveredRef.current ? -pointerNdcRef.current.y * 0.14 : 0;
      const hoverTiltY = !draggingRef.current && hoveredRef.current ? pointerNdcRef.current.x * 0.18 : 0;

      cardGroupRef.current.rotation.z = THREE.MathUtils.lerp(cardGroupRef.current.rotation.z, clampedSwingZ * 0.88, 0.22);
      cardGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        cardGroupRef.current.rotation.x,
        swingX * 0.65 + hoverTiltX,
        0.2,
      );
      cardGroupRef.current.rotation.y = spinYRef.current + hoverTiltY;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, 1, 2.5]} intensity={4.5} color={isDark ? '#2563eb' : '#3b82f6'} />
      <pointLight position={[3, -1, 2.5]} intensity={4.5} color={isDark ? '#f472b6' : '#ff5a1f'} />

      <Environment resolution={128}>
        <Lightformer intensity={2} color="white" position={[0, 3, 4]} scale={[6, 2, 1]} />
        <Lightformer intensity={2.5} color={isDark ? '#2563eb' : '#3b82f6'} position={[-4, 0, 2]} scale={[3, 6, 1]} />
        <Lightformer intensity={2.5} color={isDark ? '#ec4899' : '#ff5a1f'} position={[4, 0, 2]} scale={[3, 6, 1]} />
      </Environment>

      {/* Woven 3D Ribbon Lanyard Strap */}
      <mesh ref={strapMeshRef} geometry={ribbonGeo}>
        <meshStandardMaterial map={strapTex} roughness={0.52} metalness={0.18} side={THREE.DoubleSide} />
      </mesh>

      {/* Swinging 3D Card + Metallic Clasp (Sleeker Real-World Badge Scale) */}
      <group ref={cardGroupRef} scale={badgeScale}>
        {/* Metallic Swivel Clasp */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.22, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[0.32, 0.16, 0.11]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Rounded Glossy Physical Card Body */}
        <group position={[0, -1.25, 0]}>
          <RoundedBox args={[1.66, 2.38, 0.06]} radius={0.1} smoothness={4}>
            <meshPhysicalMaterial
              color="#0b111d"
              metalness={0.25}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.14}
            />
          </RoundedBox>

          {/* Front Printed Plate (Pose 1 Portrait) */}
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[1.58, 2.28]} />
            <meshPhysicalMaterial
              map={frontTex}
              roughness={0.24}
              metalness={0.1}
              clearcoat={0.9}
              clearcoatRoughness={0.15}
            />
          </mesh>

          {/* Back Printed Plate (ICHIRO.DEV Crest) */}
          <mesh position={[0, 0, -0.032]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.58, 2.28]} />
            <meshPhysicalMaterial
              map={backTex}
              roughness={0.26}
              metalness={0.15}
              clearcoat={0.85}
              clearcoatRoughness={0.18}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

export function Lanyard3D({ isDark, anchorSlotRef, compact = false }: Lanyard3DProps) {
  const fallback = (
    <div className="pointer-events-auto mx-auto mt-10 flex h-[380px] w-[250px] flex-col items-center justify-center rounded-3xl border border-[var(--line)] bg-[#070b14] p-5 text-white lg:ml-auto lg:mr-8 lg:mt-48 lg:h-[470px] lg:w-[290px]">
      <img
        src={PROFILE.portraits.lanyard}
        alt="Ichiro Tomita portrait"
        className="h-56 w-full rounded-2xl object-cover object-top lg:h-64"
      />
      <div className="mt-4 font-display text-xl font-extrabold">ICHIRO TOMITA</div>
      <div className="font-mono-tech text-[10px] text-[#3b82f6]">ICHIRO.DEV · 2027</div>
    </div>
  );

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className="h-full w-full select-none">
        <Canvas
          style={{ pointerEvents: 'none' }}
          dpr={[1, 2]}
          camera={{ position: [0, 0, compact ? 5.4 : 8.2], fov: 40 }}
          gl={{ alpha: true, antialias: true }}
        >
          <InteractiveBadgeScene isDark={isDark} anchorSlotRef={anchorSlotRef} compact={compact} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
