import React, { Suspense, useEffect, useState } from "react";
import { ChunkBoundary } from "../ChunkBoundary";
import { createChunk } from "../../lib/lazyChunk";

export const ORBITAL_BACKDROP_ENABLED = true;

const sceneChunk = createChunk(() => import("./OrbitalScene"));
const OrbitalScene = sceneChunk.create();

const prefersSaveData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;

export const OrbitalBackdrop: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ORBITAL_BACKDROP_ENABLED || prefersSaveData()) return;
    let idle = 0;
    let timer = 0;
    const start = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => setReady(true), {
          timeout: 2000,
        });
      } else {
        timer = window.setTimeout(() => setReady(true), 200);
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);

  if (!ready) return null;
  return (
    <ChunkBoundary>
      <Suspense fallback={null}>
        <OrbitalScene />
      </Suspense>
    </ChunkBoundary>
  );
};

export default OrbitalBackdrop;
