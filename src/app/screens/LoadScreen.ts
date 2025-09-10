import { animate } from "motion";
import type { ObjectTarget } from "motion/react";
import { Container, Sprite, Texture } from "pixi.js";

/** Screen shown while loading assets */
export class LoadScreen extends Container {
  /** Assets bundles required by this screen */
  public static assetBundles = ["preload"];

  /** The PixiJS logo */
  private pixiLogo: Sprite;

  constructor() {
    super();

    // Full image as logo
    this.pixiLogo = new Sprite(Texture.from("logo.svg"));
    this.pixiLogo.anchor.set(0.5);

    this.addChild(this.pixiLogo);
  }

  /** Resize the screen responsively */
  public resize(width: number, height: number) {
    this.pixiLogo.position.set(width / 2, height / 2);

    // Set scale to cover full width
    const scaleX = width / this.pixiLogo.texture.width;

    // Force full width fit and proportional height
    this.pixiLogo.scale.set(scaleX);

    // Optional: If height exceeds the screen, center it vertically
    const scaledHeight = this.pixiLogo.texture.height * scaleX;
    if (scaledHeight < height) {
      this.pixiLogo.position.y = height / 2;
    }
  }

  /** Show screen instantly */
  public async show() {
    this.alpha = 1;
  }

  /** Hide screen with fade out animation */
  public async hide() {
    await animate(this, { alpha: 0 } as ObjectTarget<this>, {
      duration: 0.3,
      ease: "linear",
      delay: 1,
    });
  }
}
