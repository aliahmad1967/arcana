"use client";

import {
    getHeroFramePath,
    HERO_FRAME_COUNT,
    scrollProgressToFrameIndex,
} from "@/lib/hero-frames";
import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

const LUXURY_BG = "#050403";
const LERP_FACTOR = 0.14;
const PRELOAD_AHEAD = 18;
const PRELOAD_BEHIND = 6;

type HeroScrollCanvasProps = {
  scrollProgress: MotionValue<number>;
};

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export function HeroScrollCanvas({ scrollProgress }: HeroScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: HERO_FRAME_COUNT }, () => null),
  );
  const loadingRef = useRef<Set<number>>(new Set());
  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });

  const loadFrame = useCallback((index: number) => {
    if (index < 0 || index >= HERO_FRAME_COUNT) return;
    if (framesRef.current[index] || loadingRef.current.has(index)) return;

    loadingRef.current.add(index);
    const image = new Image();
    image.decoding = "async";
    image.src = getHeroFramePath(index + 1);
    image.onload = () => {
      framesRef.current[index] = image;
      loadingRef.current.delete(index);
    };
    image.onerror = () => {
      loadingRef.current.delete(index);
    };
  }, []);

  const preloadAround = useCallback((index: number) => {
    const center = Math.round(index);
    for (let offset = -PRELOAD_BEHIND; offset <= PRELOAD_AHEAD; offset += 1) {
      loadFrame(center + offset);
    }
  }, [loadFrame]);

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = container.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    sizeRef.current = { width, height, dpr };
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  const renderFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return false;

    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    const { width, height } = sizeRef.current;
    if (width === 0 || height === 0) return false;

    const currentIndex = currentIndexRef.current;
    const floorIndex = Math.floor(currentIndex);
    const ceilIndex = Math.min(floorIndex + 1, HERO_FRAME_COUNT - 1);
    const blend = currentIndex - floorIndex;

    ctx.fillStyle = LUXURY_BG;
    ctx.fillRect(0, 0, width, height);

    const floorFrame = framesRef.current[floorIndex];
    const ceilFrame = framesRef.current[ceilIndex];

    if (floorFrame?.complete && floorFrame.naturalWidth > 0) {
      ctx.globalAlpha = 1;
      drawImageCover(ctx, floorFrame, width, height);
    }

    if (
      blend > 0.001 &&
      ceilFrame?.complete &&
      ceilFrame.naturalWidth > 0 &&
      ceilIndex !== floorIndex
    ) {
      ctx.globalAlpha = blend;
      drawImageCover(ctx, ceilFrame, width, height);
    }

    ctx.globalAlpha = 1;
    return true;
  };

  useMotionValueEvent(scrollProgress, "change", (latest) => {
    targetIndexRef.current = scrollProgressToFrameIndex(latest);
    preloadAround(targetIndexRef.current);
  });

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    targetIndexRef.current = scrollProgressToFrameIndex(scrollProgress.get());

    resizeCanvas();
    loadFrame(0);
    preloadAround(0);

    for (let index = 0; index < HERO_FRAME_COUNT; index += 1) {
      loadFrame(index);
    }

    const onResize = () => {
      resizeCanvas();
    };

    window.addEventListener("resize", onResize);

    let running = true;

    const tick = () => {
      if (!running) return;

      const target = reducedMotionRef.current
        ? 0
        : targetIndexRef.current;
      const current = currentIndexRef.current;
      const next =
        current + (target - current) * LERP_FACTOR;

      currentIndexRef.current =
        Math.abs(target - next) < 0.0005 ? target : next;

      preloadAround(currentIndexRef.current);
      renderFrame();

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  // Keep the dependency array size stable between renders.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollProgress]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-[#050403]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
