/* eslint-disable prettier/prettier */
/// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {  Graphics, Text } from "pixi.js";
import { Enemy } from "../Enemy";
import { SoundManager } from "../../../../SoundManager";
import { MainScreen } from "../MainScreen";

export class BoomTower {
    public sprite: Graphics;
    private boomSprite: Graphics | null = null;
    private isBoomActive: boolean = false;
    private target: Enemy | null = null;
    private boomSpeed: number = 8;
    private blastRadius: number = 220;
    private damage: number = 120;

    constructor(
        private mainScreen: MainScreen,
        private x: number,
        private y: number
    ) {
        this.sprite = new Graphics();

        this.sprite.beginFill(0xa9a9a9);
        this.sprite.lineStyle(3, 0x000000);
        this.sprite.drawRect(0, 0, 80, 60);

        const notchWidth = 12;
        const notchHeight = 12;
        for (let i = 0; i < 80; i += notchWidth * 2) {
            this.sprite.drawRect(i, -notchHeight, notchWidth, notchHeight);
        }
        this.sprite.endFill();

        this.sprite.beginFill(0x006666);
        this.sprite.lineStyle(2, 0x000000);
        this.sprite.drawRect(20, -30, 40, 30);
        this.sprite.endFill();

        this.sprite.lineStyle(8, 0x004c4c, 1);
        this.sprite.moveTo(40, -30);
        this.sprite.lineTo(70, -50);

        this.sprite.beginFill(0x000000, 0.2);
        this.sprite.drawEllipse(40, 60, 40, 10);
        this.sprite.endFill();

        this.sprite.x = this.x;
        this.sprite.y = this.y;

        this.sprite.interactive = true;
        this.sprite.cursor = "pointer";
        this.sprite.on("pointerdown", () => this.activateBoom());

        this.mainScreen.addChild(this.sprite);
    }

    private activateBoom() {
        if (this.mainScreen.coins >= 200 && !this.isBoomActive) {
            this.mainScreen.coins -= 200;
            this.mainScreen.bar.update(this.mainScreen.lives, this.mainScreen.coins);

            this.isBoomActive = true;

            this.boomSprite = new Graphics();
            this.boomSprite.beginFill(0xff4500);
            this.boomSprite.moveTo(0, -12);
            this.boomSprite.lineTo(6, 12);
            this.boomSprite.lineTo(-6, 12);
            this.boomSprite.lineTo(0, -12);
            this.boomSprite.endFill();

            this.boomSprite.x = this.x + 40;
            this.boomSprite.y = this.y - 30;

            this.mainScreen.addChild(this.boomSprite);
        } else if (this.mainScreen.coins < 200) {
            const text = new Text("You need 200 coins to fire!", {
                fill: 0xff0000,
                fontSize: 24,
                fontWeight: "bold",
            });
            text.x = this.x - 50;
            text.y = this.y - 80;
            this.mainScreen.addChild(text);

            setTimeout(() => {
                if (text.parent) this.mainScreen.removeChild(text);
            }, 1500);
        }
    }

    public update(enemies: Enemy[]): void {
        if (this.isBoomActive && this.boomSprite) {
            if (!this.target && enemies.length > 0) this.target = enemies[0];

            if (this.target) {
                const dx = this.target.sprite.x - this.boomSprite.x;
                const dy = this.target.sprite.y - this.boomSprite.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                const moveX = (dx / distance) * this.boomSpeed;
                const moveY = (dy / distance) * this.boomSpeed;

                this.boomSprite.x += moveX;
                this.boomSprite.y += moveY;

                this.boomSprite.rotation = Math.atan2(dy, dx) + Math.PI / 2;

                if (distance <= 5) this.explode(enemies);
            } else {
                this.destroyBoom();
            }
        }
    }

    private explode(enemies: Enemy[]) {
        SoundManager.playExplosionSound();

        const blast = new Graphics();
        blast.beginFill(0xffff00, 0.8);
        blast.drawCircle(this.boomSprite!.x, this.boomSprite!.y, this.blastRadius);
        blast.endFill();
        this.mainScreen.addChild(blast);

        for (let i = enemies.length - 1; i >= 0; i--) {
            const enemy = enemies[i];
            const dx = enemy.sprite.x - this.boomSprite!.x;
            const dy = enemy.sprite.y - this.boomSprite!.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= this.blastRadius) {
                enemy.takeDamage(this.damage, this.mainScreen);

                if (enemy.health <= 0) {
                    this.mainScreen.coins += 200;
                    this.mainScreen.bar.update(this.mainScreen.lives, this.mainScreen.coins);
                    enemies.splice(i, 1);
                }
            }
        }

        setTimeout(() => {
            if (blast.parent) this.mainScreen.removeChild(blast);
        }, 500);

        this.destroyBoom();
    }

    private destroyBoom() {
        if (this.boomSprite && this.boomSprite.parent) this.boomSprite.parent.removeChild(this.boomSprite);
        this.boomSprite = null;
        this.isBoomActive = false;
        this.target = null;
    }
}
