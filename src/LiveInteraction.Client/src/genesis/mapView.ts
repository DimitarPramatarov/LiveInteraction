import { Application, Graphics } from 'pixi.js';
import type { WorldSnapshot } from './worldSnapshot';

const tileSize = 16;
const backgroundColor = 0x10151c;
const grassColor = 0x3f7d4a;
const gridColor = 0x356b3f;

export class MapView {
  private readonly app = new Application();

  private readonly ground = new Graphics();

  private world: WorldSnapshot | null = null;

  async attach(container: HTMLElement): Promise<void> {
    await this.app.init({ background: backgroundColor, resizeTo: container, antialias: true });
    container.appendChild(this.app.canvas);
    this.app.stage.addChild(this.ground);
    this.app.renderer.on('resize', () => this.fitToScreen());
  }

  show(world: WorldSnapshot): void {
    this.world = world;
    const width = world.width * tileSize;
    const height = world.height * tileSize;

    this.ground.clear().rect(0, 0, width, height).fill(grassColor);

    for (let x = 0; x <= world.width; x++) {
      this.ground.moveTo(x * tileSize, 0).lineTo(x * tileSize, height);
    }

    for (let y = 0; y <= world.height; y++) {
      this.ground.moveTo(0, y * tileSize).lineTo(width, y * tileSize);
    }

    this.ground.stroke({ width: 1, color: gridColor });
    this.fitToScreen();
  }

  private fitToScreen(): void {
    if (this.world === null) {
      return;
    }

    const width = this.world.width * tileSize;
    const height = this.world.height * tileSize;
    const scale = Math.min(this.app.screen.width / width, this.app.screen.height / height);

    this.ground.scale.set(scale);
    this.ground.position.set(
      (this.app.screen.width - width * scale) / 2,
      (this.app.screen.height - height * scale) / 2,
    );
  }
}
