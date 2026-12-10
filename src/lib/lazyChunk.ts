import { ComponentType, LazyExoticComponent, lazy } from "react";

type ChunkModule<P> = { default: ComponentType<P> };

export function createChunk<P extends object>(
  load: () => Promise<ChunkModule<P>>,
) {
  let pending: Promise<ChunkModule<P>> | null = null;
  const loadOnce = () => {
    pending ??= load().catch((error) => {
      pending = null;
      throw error;
    });
    return pending;
  };
  return {
    prefetch: () => {
      loadOnce().catch(() => {});
    },
    create: (): LazyExoticComponent<ComponentType<P>> => lazy(loadOnce),
  };
}
