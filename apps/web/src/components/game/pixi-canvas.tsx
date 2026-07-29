'use client';

import type { Game } from '@gather-lite/game-engine';
import { useEffect, useRef } from 'react';

/**
 * Mounts the PixiJS-powered engine into the DOM and manages its lifecycle.
 * All rendering/game logic lives in @gather-lite/game-engine — this
 * component only wires the engine to React's mount/unmount lifecycle.
 * The engine is imported dynamically so its (browser-only) PixiJS
 * dependency never loads during server rendering.
 */
export function PixiCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let game: Game | undefined;
    let cancelled = false;

    void import('@gather-lite/game-engine').then(({ Game: GameClass }) => {
      if (cancelled) return;
      game = new GameClass({ container });
      void game.start();
    });

    return () => {
      cancelled = true;
      game?.destroy();
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
