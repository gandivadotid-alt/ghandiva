import { useEffect, useRef } from 'react';
import type { StudioTheme } from '../data/catalog';

interface WaveMeshCanvasProps {
  theme: StudioTheme;
}

function parseRgb(str: string): [number, number, number] {
  const parts = str.split(',');
  return [Number(parts[0]), Number(parts[1]), Number(parts[2])];
}

function stepRgb(cur: [number, number, number], targetStr: string, speed: number): string {
  const target = parseRgb(targetStr);
  cur[0] += (target[0] - cur[0]) * speed;
  cur[1] += (target[1] - cur[1]) * speed;
  cur[2] += (target[2] - cur[2]) * speed;
  return `${Math.round(cur[0])}, ${Math.round(cur[1])}, ${Math.round(cur[2])}`;
}

export function WaveMeshCanvas({ theme }: WaveMeshCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<StudioTheme>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let phase = 0.4;
    let rafId = 0;

    const currentWaveRgb = {
      waveDot: parseRgb(themeRef.current.waveDot),
      waveHaloCenter: parseRgb(themeRef.current.waveHaloCenter),
      waveHaloOuter: parseRgb(themeRef.current.waveHaloOuter),
      waveCoreCenter: parseRgb(themeRef.current.waveCoreCenter),
      waveCoreOuter: parseRgb(themeRef.current.waveCoreOuter),
    };

    const resize = () => {
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const computeWavePoints = (i: number, lineCount: number, steps: number, t: number) => {
      const norm = i / (lineCount - 1);
      const offset = (norm - 0.5) * 2;
      const pts: Array<{ x: number; y: number }> = new Array(steps + 1);
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = u * (width + 80) - 40;
        const baseLine =
          height * (0.62 - u * 0.16) +
          Math.sin(u * Math.PI * 2.2 + t * 0.85) * (height * 0.095) +
          Math.cos(u * Math.PI * 1.4 - t * 0.55) * (height * 0.045);
        const twistSpread =
          Math.sin(u * Math.PI * 2.6 - t * 0.9 + norm * 0.45) * (height * 0.085) +
          Math.cos(u * Math.PI * 1.8 + t * 0.6) * (height * 0.035);
        const edgeFlare = 1 + Math.pow(Math.abs(u - 0.52) * 1.6, 2) * 0.85;
        pts[s] = { x, y: baseLine + offset * twistSpread * edgeFlare };
      }
      return { pts, offset };
    };

    const traceSmoothPath = (pts: Array<{ x: number; y: number }>) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let s = 1; s < pts.length - 1; s++) {
        const mx = (pts[s].x + pts[s + 1].x) * 0.5;
        const my = (pts[s].y + pts[s + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[s].x, pts[s].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
    };

    const draw = (t: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const target = themeRef.current;
      const lerpSpeed = prefersReducedMotion ? 1 : 0.08;
      const dotRgb = stepRgb(currentWaveRgb.waveDot, target.waveDot, lerpSpeed);
      const haloCenterRgb = stepRgb(currentWaveRgb.waveHaloCenter, target.waveHaloCenter, lerpSpeed);
      const haloOuterRgb = stepRgb(currentWaveRgb.waveHaloOuter, target.waveHaloOuter, lerpSpeed);
      const coreCenterRgb = stepRgb(currentWaveRgb.waveCoreCenter, target.waveCoreCenter, lerpSpeed);
      const coreOuterRgb = stepRgb(currentWaveRgb.waveCoreOuter, target.waveCoreOuter, lerpSpeed);

      const dotSpacing = 28;
      for (let gx = 14; gx < width; gx += dotSpacing) {
        const edgeFade = Math.max(0, 1 - Math.abs(gx / width - 0.5) * 2.2);
        const sideMask = 1 - edgeFade * 0.85;
        if (sideMask < 0.25) continue;
        for (let gy = 14; gy < height; gy += dotSpacing) {
          const vFade = Math.sin((gy / height) * Math.PI);
          const alpha = 0.09 * sideMask * vFade;
          if (alpha > 0.015) {
            ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(gx, gy, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      const lineCount = 20;
      const steps = 160;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 0; i < lineCount; i++) {
        const strand = computeWavePoints(i, lineCount, steps, t);
        const isCenter = Math.abs(strand.offset) < 0.35;

        traceSmoothPath(strand.pts);
        ctx.strokeStyle = isCenter
          ? `rgba(${haloCenterRgb}, 0.16)`
          : `rgba(${haloOuterRgb}, 0.08)`;
        ctx.lineWidth = isCenter ? 4.5 : 2.6;
        ctx.stroke();

        traceSmoothPath(strand.pts);
        const coreAlpha = isCenter ? 0.52 : 0.2 + (1 - Math.abs(strand.offset)) * 0.22;
        ctx.strokeStyle = isCenter
          ? `rgba(${coreCenterRgb}, ${coreAlpha.toFixed(3)})`
          : `rgba(${coreOuterRgb}, ${coreAlpha.toFixed(3)})`;
        ctx.lineWidth = isCenter ? 1.25 : 0.85;
        ctx.stroke();
      }
      ctx.restore();
    };

    resize();
    draw(phase);

    const onResize = () => {
      resize();
      draw(phase);
    };
    window.addEventListener('resize', onResize);

    if (prefersReducedMotion) {
      redrawRef.current = () => draw(phase);
    } else {
      const tick = () => {
        phase += 0.014;
        draw(phase);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      redrawRef.current = null;
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
