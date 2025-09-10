/* eslint-disable prettier/prettier */
import { Graphics, Container } from "pixi.js";
import { Enemy } from "../Enemy";
import { SoundManager } from "../../../../SoundManager";

class CannonBall {
    public sprite: Graphics;
    public speed: number;
    private target: Enemy;

    constructor(container: Container, fromX: number, fromY: number, target: Enemy, speed: number = 6) {
        this.sprite = new Graphics();
        this.sprite.beginFill(0x964B00);
        this.sprite.drawCircle(0, 0, 15);
        this.sprite.endFill();
        this.sprite.x = fromX;
        this.sprite.y = fromY;
        container.addChild(this.sprite);

        this.target = target;
        this.speed = speed;

        SoundManager.playCannonSound();
    }

    update(container: Container): boolean {
        if (!this.target.sprite.parent) {
            this.destroy(container);
            return false;
        }

        const dx = this.target.sprite.x - this.sprite.x;
        const dy = this.target.sprite.y - this.sprite.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 1000) {
            this.destroy(container);
            return false;
        }

        if (dist < 5) {
            this.target.takeDamage(this.target.maxHealth / 2, container);

            if (this.target.health <= 0 && 'coins' in container && 'bar' in container) {
                // (container as any).coins += 50;
                // (container as any).bar.update((container as any).lives, (container as any).coins);
            }

            this.destroy(container);
            return false;
        }

        this.sprite.x += (dx / dist) * this.speed;
        this.sprite.y += (dy / dist) * this.speed;

        return true;
    }

    private destroy(container: Container) {
        if (this.sprite.parent) container.removeChild(this.sprite);
    }
}

export class Cannon {
    public sprite: Graphics;
    private container: Container;
    private range: number;
    private fireChance: number;
    private cannonBalls: CannonBall[] = [];

    constructor(container: Container, x: number, y: number, range: number = 600, fireChance: number = 0.02) {
        this.container = container;
        this.range = range;
        this.fireChance = fireChance;

        this.sprite = new Graphics();
        this.sprite.x = x;
        this.sprite.y = y;
        this.drawCannon();

        container.addChild(this.sprite);
    }

    private drawCannon() {
        this.sprite.beginFill(0x555555);
        this.sprite.drawRect(-40, -20, 80, 40);
        this.sprite.endFill();

        this.sprite.beginFill(0x333333);
        this.sprite.drawPolygon([-30,-20, -30,-50, 30,-50, 30,-20]);
        this.sprite.endFill();

        this.sprite.beginFill(0x0088ff);
        this.sprite.drawPolygon([-20,-50, -20,-60, 20,-60, 20,-50]);
        this.sprite.endFill();

        const ventCount = 5;
        const ventSpacing = 8;
        for (let i = 0; i < ventCount; i++) {
            this.sprite.beginFill(0x0066cc);
            this.sprite.drawRect(-15, -58 - i * ventSpacing, 30, 4);
            this.sprite.endFill();
        }
    }

    public update(enemies: Enemy[]) {
        for (const enemy of enemies) {
            const dx = enemy.sprite.x - this.sprite.x;
            const dy = enemy.sprite.y - this.sprite.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= this.range && Math.random() < this.fireChance) {
                this.cannonBalls.push(new CannonBall(this.container, this.sprite.x, this.sprite.y, enemy));
            }
        }

        this.cannonBalls = this.cannonBalls.filter((ball) => ball.update(this.container));
    }
}
