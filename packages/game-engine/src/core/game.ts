import { Application } from 'pixi.js';

export interface GameOptions {
  container: HTMLElement;
  backgroundColor?: number;
}

/**
 * Root of the engine. Owns the PixiJS Application and its lifecycle.
 * Reusable across Gather Lite, Cozy Village, and future titles — no
 * game-specific logic belongs here.
 */
export class Game {
  private readonly app: Application;
  private readonly container: HTMLElement;
  private started = false;

  constructor(private readonly options: GameOptions) {
    this.container = options.container;
    this.app = new Application();
  }

  async start(): Promise<void> {
    if (this.started) return;

    await this.app.init({
      resizeTo: this.container,
      backgroundColor: this.options.backgroundColor ?? 0x1a1a1a,
      antialias: true,
    });

    this.container.appendChild(this.app.canvas);
    this.started = true;
  }

  destroy(): void {
    if (!this.started) return;

    this.app.destroy(true, { children: true });
    this.started = false;
  }
}
