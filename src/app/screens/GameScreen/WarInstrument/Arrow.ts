/* eslint-disable prettier/prettier */
import { Graphics, Container } from "pixi.js";
import { Enemy } from "../Enemy";
import { Tower } from "../Tower";
import { SoundManager } from "../../../../SoundManager";

export class Arrow {
    public sprite: Graphics;
    public speed: number;
    private target: Enemy;

    constructor(container: Container, fromX: number, fromY: number, target: Enemy, speed: number = 10) {
        this.sprite = new Graphics();
        this.sprite.beginFill(0xffff00);
        this.sprite.drawRect(0, 0, 10, 3);
        this.sprite.endFill();
        this.sprite.x = fromX;
        this.sprite.y = fromY;
        container.addChild(this.sprite);

        this.target = target;
        this.speed = speed;

        SoundManager.playArrowSound();
    }

    update(container: Container): boolean {
        if (!this.target.sprite.parent) return false;

        const dx = this.target.sprite.x - this.sprite.x;
        const dy = this.target.sprite.y - this.sprite.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 5) {
            this.target.takeDamage(this.target.maxHealth / 4, container);
            container.removeChild(this.sprite);
            return false;
        }

        this.sprite.x += (dx / dist) * this.speed;
        this.sprite.y += (dy / dist) * this.speed;
        return true;
    }

    public static createArchers(container: Container, towersArray: Tower[], positions: { x: number; y: number }[]) {
        positions.forEach((pos) => {
            const spot = new Graphics();
            spot.beginFill(0x0000ff);
            spot.drawRect(0, 0, 20, 30);
            spot.endFill();
            spot.x = pos.x;
            spot.y = pos.y;
            spot.interactive = true;
            spot.cursor = "pointer";
            container.addChild(spot);

            spot.on("pointerdown", () => {
                container.removeChild(spot);
                towersArray.push(new Tower(container, pos.x, pos.y, 300));
            });
        });
    }
}
