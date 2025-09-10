/* eslint-disable prettier/prettier */
import { Graphics, Container } from "pixi.js";
import { SoundManager } from "../../../../SoundManager";

export class Enemy {
    public sprite: Graphics;
    public speed: number;
    public maxHealth: number;
    public health: number;
    public healthBar: Graphics;

    constructor(container: Container, type: "dragon" | "tiger" | "bat", startX: number = 0, startY: number = 600, speed: number = 2) {
        this.sprite = new Graphics();

        switch (type) {
            case "dragon":
                this.maxHealth = 50;
                this.speed = speed;
                this.drawDragon();
                break; 
            case "tiger":
                this.maxHealth = 30;
                this.speed = speed + 1;
                this.drawTiger();
                break;
            case "bat":
                this.maxHealth = 25;
                this.speed = speed + 3;
                this.drawBat();
                break;
            default:
                this.maxHealth = 10;
                this.speed = speed;
        }

        this.health = this.maxHealth;
        this.sprite.x = startX;
        this.sprite.y = startY;
        container.addChild(this.sprite);

        this.healthBar = new Graphics();
        this.updateHealthBar();
        container.addChild(this.healthBar);
    }

    private drawDragon() {
        const g = this.sprite;
        g.clear();
        g.beginFill(0xff3333);
        g.drawEllipse(0, 0, 30, 20);
        g.endFill();
        g.beginFill(0xff6666, 0.7);
        g.drawPolygon([-30, 0, -50, -20, -40, 0]);
        g.drawPolygon([30, 0, 50, -20, 40, 0]);
        g.endFill();
        g.beginFill(0xffffff);
        g.drawCircle(-10, -5, 5);
        g.drawCircle(10, -5, 5);
        g.endFill();
        g.beginFill(0x000000);
        g.drawCircle(-10, -5, 2);
        g.drawCircle(10, -5, 2);
        g.endFill();
        g.beginFill(0xff2222);
        g.drawRect(-15, 5, 30, 5);
        g.endFill();
    }

    private drawTiger() {
        const g = this.sprite;
        g.clear();
        g.beginFill(0xffaa00);
        g.drawEllipse(0, 0, 35, 20);
        g.endFill();
        g.lineStyle(2, 0x000000, 1);
        g.moveTo(-20, -5);
        g.lineTo(20, -5);
        g.moveTo(-15, 0);
        g.lineTo(15, 0);
        g.moveTo(-10, 5);
        g.lineTo(10, 5);
        g.beginFill(0xffffff);
        g.drawCircle(-10, -5, 5);
        g.drawCircle(10, -5, 5);
        g.endFill();
        g.beginFill(0x000000);
        g.drawCircle(-10, -5, 2);
        g.drawCircle(10, -5, 2);
        g.endFill();
    }

    private drawBat() {
        const g = this.sprite;
        g.clear();
        g.beginFill(0x333333);
        g.drawEllipse(0, 0, 20, 10);
        g.endFill();
        g.beginFill(0x555555, 0.8);
        g.drawPolygon([-20, 0, -40, -20, -30, 0, -40, 20, -20, 0]);
        g.drawPolygon([20, 0, 40, -20, 30, 0, 40, 20, 20, 0]);
        g.endFill();
        g.beginFill(0xffffff);
        g.drawCircle(-7, -3, 3);
        g.drawCircle(7, -3, 3);
        g.endFill();
        g.beginFill(0x000000);
        g.drawCircle(-7, -3, 1);
        g.drawCircle(7, -3, 1);
        g.endFill();
    }

    update(widthLimit: number = 2200) {
        this.sprite.x += this.speed;
        this.healthBar.x = this.sprite.x - 20;
        this.healthBar.y = this.sprite.y - 30;

        if (this.sprite.x > widthLimit) this.sprite.x = 0;
    }

    takeDamage(amount: number, container: Container) {
        this.health -= amount;
        this.updateHealthBar();
        if (this.health <= 0) {
            this.destroy(container);
        }
    }

    private updateHealthBar() {
        this.healthBar.clear();
        this.healthBar.beginFill(0xff0000);
        this.healthBar.drawRect(0, 0, 40, 5);
        this.healthBar.endFill();
        this.healthBar.beginFill(0x00ff00);
        const healthWidth = (this.health / this.maxHealth) * 40;
        this.healthBar.drawRect(0, 0, healthWidth, 5);
        this.healthBar.endFill();
    }

    private destroy(container: Container) {
        SoundManager.playExplosionSound();

        const explosion = new Graphics();
        explosion.beginFill(0xffff00);
        explosion.drawCircle(this.sprite.x, this.sprite.y, 30);
        explosion.endFill();
        container.addChild(explosion);

        setTimeout(() => {
            container.removeChild(explosion);
        }, 300);

        container.removeChild(this.sprite);
        container.removeChild(this.healthBar);
    }
}
