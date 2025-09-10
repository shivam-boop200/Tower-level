/* eslint-disable prettier/prettier */
import { Container, Graphics } from "pixi.js";
import { Arrow } from "../GameScreen/WarInstrument/Arrow";
import { Enemy } from "./Enemy";

export class Tower {
    public sprite: Graphics;
    public rangeCircle: Graphics;
    public range: number;
    private arrows: Arrow[] = [];
    private canShoot: boolean = true;

    constructor(container: Container, x: number, y: number, range: number = 200) {
        this.range = range;

        this.sprite = new Graphics();
        this.sprite.beginFill(0xfffff);
        this.sprite.drawRect(0, 0, 20, 30);
        this.sprite.endFill();
        this.sprite.x = x;
        this.sprite.y = y;
        container.addChild(this.sprite);

        this.rangeCircle = new Graphics();
        this.rangeCircle.beginFill(0x00ff00, 0.2);
        this.rangeCircle.drawCircle(0, 0, this.range);
        this.rangeCircle.endFill();
        this.rangeCircle.x = x + 10;
        this.rangeCircle.y = y + 15;
        this.rangeCircle.visible = false;
        container.addChild(this.rangeCircle);

        this.sprite.interactive = true;
        this.sprite.on("pointerdown", () => {
            this.rangeCircle.visible = !this.rangeCircle.visible;
        });
    }

    public update(enemies: Enemy[], container: Container) {
        if (this.canShoot) {
            const target = enemies.find(
                (enemy) =>
                    Math.hypot(enemy.sprite.x - (this.sprite.x + 10), enemy.sprite.y - (this.sprite.y + 15)) <=
                    this.range
            );

            if (target) {
                const arrow = new Arrow(container, this.sprite.x + 10, this.sprite.y + 15, target, 8);
                this.arrows.push(arrow);
                this.canShoot = false;
            }
        }

        this.arrows = this.arrows.filter((arrow) => {
            const alive = arrow.update(container);
            if (!alive) this.canShoot = true;
            return alive;
        });
    }
}
