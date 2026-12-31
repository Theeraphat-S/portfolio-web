/// <reference types="vite/client" />
import React, { useEffect, useRef, useState } from "react";
import { useStoryScroll } from "../../context/useStoryScroll";
import { personalData } from "../../data";
import { lonLatToVec, paintLandMask } from "./geometry";
import { BODIES, project, restAt, sceneAt } from "./journey";
import { createRenderer } from "./renderer";
import type { Palette, Renderer, Rgb } from "./renderer";

const WIDE = "(min-width: 64rem)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const COASTLINE_URL = "/orbital/coastline-110m.bin";
const STARS = 1800;
const STARS_FULL_AREA = 1440 * 900;
const SLOW_FRAME_MS = 20;
const SAMPLE_FRAMES = 30;
const FADE_MS = 900;
const SWING_MS = 4500;
const DRIFT = 0.12;
// Idle motion is slow, so every other 60 Hz frame is enough.
const IDLE_FRAME_MS = 30;
// The page column: max-w-6xl in App.tsx.
const COPY_WIDTH = 1152;

const token = (name: keyof Palette) =>
  name === "ink" || name === "void" ? `--color-${name}` : `--planet-${name}`;

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const names = [...BODIES, "ink", "void"] as const;
  return Object.fromEntries(
    names.map((name) => {
      const raw = style.getPropertyValue(token(name)).trim();
      const hex = /^#[0-9a-f]{6}$/i.test(raw) ? raw : "#94a1b9";
      const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
      return [name, rgb as Rgb];
    }),
  ) as Palette;
}

const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const easeOut = (t: number) => 1 - (1 - clamp01(t)) ** 4;

const { homeCity } = personalData;
const PIN = lonLatToVec(homeCity.lon, homeCity.lat);
const PIN_LABEL = `${homeCity.code} · ${homeCity.lat.toFixed(2)}°N ${homeCity.lon.toFixed(2)}°E`;

export interface OrbitalSceneProps {
  ready: boolean;
  paused: boolean;
  /** Whether the sky moves on its own, so there is something to pause. */
  onMoves: (moves: boolean) => void;
}

const OrbitalScene: React.FC<OrbitalSceneProps> = ({
  ready,
  paused,
  onMoves,
}) => {
  const { position } = useStoryScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(ready);
  const pausedRef = useRef(paused);
  const requestRef = useRef<() => void>(() => {});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    readyRef.current = ready;
    pausedRef.current = paused;
    requestRef.current();
  }, [ready, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pin = pinRef.current;
    if (!canvas || !pin) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.hidden = true;
      return;
    }
    let renderer: Renderer | null = null;
    let cancelled = false;

    const wide = window.matchMedia(WIDE);
    const reduced = window.matchMedia(REDUCED);
    let raf = 0;
    let startedAt = -1;
    let lastFrame = 0;
    let scrolled = false;
    let wasScrolled = false;
    let clock = 0;
    let samples: number[] = [];
    let level = 0;
    let rest = -1;
    let width = 1;
    let height = 1;

    // Reduced motion and slow devices cut between one still per chapter.
    const isStill = () => reduced.matches || level >= 2;

    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    requestRef.current = request;

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      const dpr = level >= 1 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      renderer?.resize(width, height, dpr);
      // Resizing clears the canvas, so the next frame may not be skipped.
      lastFrame = 0;
      request();
    };

    const stepDown = () => {
      level += 1;
      samples = [];
      onMoves(!isStill());
      resize();
    };

    function frame(now: number) {
      raf = 0;
      if (!renderer || !pin || !readyRef.current) return;
      if (startedAt < 0) startedAt = now;
      const still = isStill();
      const elapsed = reduced.matches ? Infinity : now - startedAt;
      const moves = !still && !pausedRef.current;
      const sinceLast = lastFrame ? now - lastFrame : 0;

      if (moves && lastFrame && !scrolled && elapsed > SWING_MS) {
        const covered = "dialogOpen" in document.documentElement.dataset;
        if (covered || sinceLast < IDLE_FRAME_MS) {
          request();
          return;
        }
      }
      if (moves) clock += Math.min(sinceLast, 100) / 1000;

      const p = still ? restAt(position.get()) : position.get();
      rest = still ? p : -1;
      // A phone still sits under the copy for its whole chapter, so it stays faint.
      const faint = still && p > 0 && !wide.matches ? 0.35 : 1;
      const fadeIn = easeOut(elapsed / FADE_MS) * faint;
      const scene = sceneAt({
        position: p,
        width,
        height,
        scrolled: window.scrollY,
        wide: wide.matches,
        fadeIn,
        swing: 1 - easeOut(elapsed / SWING_MS),
        time: still ? 0 : clock,
      });
      const half = Math.min(1, COPY_WIDTH / width) / 2;
      // The Hero keeps its right side as open sky around the Sun.
      const openSky = wide.matches ? half * (1 - clamp01(p)) : 0;
      renderer.render({
        scene,
        starAlpha: fadeIn / faint,
        starShare:
          Math.min(1, (width * height) / STARS_FULL_AREA) *
          (level >= 1 ? 0.5 : 1),
        drift: still ? 0 : (window.scrollY / height) * DRIFT,
        copy: [0.5 - half, 0.5 + half - openSky],
        time: still ? 0 : clock,
      });

      const earth = p > 4.5 && scene.front.find((b) => b.name === "earth");
      // A still sky stays put while the copy scrolls over it, so the label would end up under text.
      if (earth && wide.matches && !still) {
        const [x, y, facing] = project(earth, PIN);
        pin.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        pin.style.opacity = (
          clamp01(facing * 4) *
          clamp01((p - 5.3) * 8) *
          clamp01((5.84 - p) * 8)
        ).toFixed(3);
      } else {
        pin.style.opacity = "0";
      }

      // Idle frames are spaced out on purpose; only back-to-back scroll frames show the device's speed.
      if (scrolled && wasScrolled && !still && elapsed > FADE_MS) {
        if (lastFrame && sinceLast < 250) samples.push(sinceLast);
        if (samples.length >= SAMPLE_FRAMES) {
          const mean =
            samples.reduce((sum, ms) => sum + ms, 0) / samples.length;
          samples = [];
          if (mean > SLOW_FRAME_MS) stepDown();
        }
      }
      wasScrolled = scrolled;
      scrolled = false;
      lastFrame = now;

      if (
        moves ||
        elapsed < FADE_MS ||
        (elapsed < SWING_MS && p < 1 && !still)
      ) {
        request();
      }
    }

    const onScroll = () => {
      if (isStill() && rest > 0 && restAt(position.get()) === rest) return;
      scrolled = true;
      request();
    };
    const onReduced = () => {
      onMoves(!isStill());
      request();
    };
    const onLost = () => {
      cancelled = true;
      renderer = null;
      cancelAnimationFrame(raf);
      onMoves(false);
      setFailed(true);
    };

    const unsubscribe = position.on("change", onScroll);
    window.addEventListener("resize", resize);
    wide.addEventListener("change", request);
    reduced.addEventListener("change", onReduced);
    canvas.addEventListener("webglcontextlost", onLost);

    if (import.meta.env.DEV) {
      (window as Window & { __orbital?: object }).__orbital = {
        level: () => level,
        clock: () => clock,
        stepDown,
      };
    }

    const start = async () => {
      const created = await createRenderer(gl, readPalette(), STARS);
      if (cancelled) return;
      if (!created) {
        setFailed(true);
        return;
      }
      renderer = created;
      onMoves(!isStill());
      resize();
      const response = await fetch(COASTLINE_URL);
      if (!response.ok) return;
      const data = await response.arrayBuffer();
      const mask = cancelled ? null : paintLandMask(data);
      if (!mask) return;
      renderer.setLand(mask);
      request();
    };
    // Without the coastline Earth falls back to noise continents.
    start().catch(() => {});

    return () => {
      cancelled = true;
      onMoves(false);
      cancelAnimationFrame(raf);
      unsubscribe();
      window.removeEventListener("resize", resize);
      wide.removeEventListener("change", request);
      reduced.removeEventListener("change", onReduced);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [position, onMoves]);

  if (failed) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        ref={pinRef}
        className="absolute left-0 top-0 hidden lg:block will-change-transform"
        style={{ opacity: 0 }}
      >
        <span className="absolute -left-1 -top-1 size-2 rounded-full bg-signal ring-2 ring-void" />
        <span className="absolute bottom-3 left-0 -translate-x-1/2 rounded bg-void/80 px-1.5 py-0.5 font-mono text-xs text-ink whitespace-nowrap">
          {PIN_LABEL}
        </span>
      </div>
    </div>
  );
};

export default OrbitalScene;
