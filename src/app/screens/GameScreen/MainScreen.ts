/* eslint-disable prettier/prettier */
import { Container, Graphics } from "pixi.js";
import { Enemy } from "../GameScreen/Enemy/Enemy";
import { Tree } from "./Tree";
import { Bar } from "./Bar";
import { Tower } from "./Tower";
import { BoomTower } from "./WarInstrument/Boom";
import { Cannon } from "./WarInstrument/Cannon";
import { Arrow } from "./WarInstrument/Arrow";
import { SoundManager } from "../../../SoundManager";
import { ResultPopup } from "../../popups/ResultPopup";
import { MiniCastle } from "./MiniCastle";

export class MainScreen extends Container {
    private road: Graphics;
    private mainTower: Container;
    private trees: Tree[] = [];
    private towers: Tower[] = [];
    private boomTowers: BoomTower[] = [];
    private cannon: Cannon | null = null;
    private currentLevel: number = 1;

    public enemies: Enemy[] = [];
    public lives: number = 3;
    public coins: number = 0;
    public bar: Bar;

    private totalEnemiesSpawned: number = 0;
    private maxEnemies: number = 0;

    private baseWidth: number = 2700;
    private baseHeight: number = 1220;
    private scaleFactor: number = 1;

    private isPaused: boolean = false; 

    constructor(width: number = 2700, height: number = 1220) {
        super();
        SoundManager.playBackgroundSound();

        const bg = new Graphics();
        bg.beginFill(0x13422b);
        bg.drawRect(0, 0, width, height);
        bg.endFill();
        this.addChild(bg);

        this.bar = new Bar(this.lives, this.coins);
        this.bar.x = (width - 500 - 400) / 2 + 400;
        this.bar.y = 10;
        this.addChild(this.bar);

        this.road = new Graphics();
        this.road.beginFill(0x555555);
        this.road.drawRect(0, height / 2 - 75, width, 150);
        this.road.endFill();
        this.addChild(this.road);

        const castle = new MiniCastle();
        castle.x = 2550;
        castle.y = height / 2 - 80;
        this.mainTower = castle;
        this.addChild(castle);

        this.trees = Tree.createDefaultTrees(height);
        for (const tree of this.trees) this.addChild(tree.container);

        const archerPositions = [
            { x: 700, y: height / 2.2 - 60 },
            { x: 150, y: height / 1.7 + 30 },
        ];
        Arrow.createArchers(this, this.towers, archerPositions);

        this.startLevel(1);
        this.animate(); // Only called once

        this.resize(window.innerWidth, window.innerHeight);
        window.addEventListener("resize", () => {
            this.resize(window.innerWidth, window.innerHeight);
        });
    }

    public resize(width: number, height: number) {
        const scaleX = width / this.baseWidth;
        const scaleY = height / this.baseHeight;
        this.scaleFactor = Math.min(scaleX, scaleY);
        this.scale.set(this.scaleFactor);
        this.position.set(
            (width - this.baseWidth * this.scaleFactor) / 2,
            (height - this.baseHeight * this.scaleFactor) / 2
        );
    }

    private startLevel(level: number) {
        this.currentLevel = level;
        this.totalEnemiesSpawned = 0;
        this.enemies = [];

        switch (level) {
            case 1:
                this.maxEnemies = 3;
                this.cannon = null;
                this.boomTowers = [];
                break;
            case 2:
                this.maxEnemies = 9;
                if (!this.cannon)
                    this.cannon = new Cannon(this, 1400, this.baseHeight / 2.5 - 20, 600);
                break;
            case 3:
                this.maxEnemies = 12;
                if (!this.boomTowers.length) {
                    const boomTower = new BoomTower(this, 2400, this.baseHeight / 8.5);
                    this.boomTowers.push(boomTower);
                }
                break;
        }

        this.spawnEnemies(this.maxEnemies);
    }

    private spawnEnemies(count: number) {
        const types: ("dragon" | "tiger" | "bat")[] = ["dragon", "tiger", "bat"];
        for (let i = 0; i < count; i++) {
            if (this.totalEnemiesSpawned >= this.maxEnemies) break;
            const type = types[Math.floor(Math.random() * types.length)];
            const enemy = new Enemy(
                this,
                type,
                0,
                600,
                Math.random() * 2 + 1
            );
            this.enemies.push(enemy);
            this.totalEnemiesSpawned++;
        }
    }

    private animate() {
        const tick = () => {
            if (!this.isPaused) {
                this.enemies.forEach((enemy) => enemy.update(this.baseWidth));

                this.towers.forEach((tower) => tower.update(this.enemies, this));
                if (this.cannon) this.cannon.update(this.enemies);
                this.boomTowers.forEach((boomTower) => boomTower.update(this.enemies));

                for (const enemy of this.enemies) {
                    if (enemy.sprite.x >= this.mainTower.x) {
                        this.lives--;
                        this.bar.update(this.lives, this.coins);
                        this.removeEnemy(enemy);
                        if (this.lives <= 0) {
                            this.gameOver();
                            return;
                        }
                    }
                }

                for (let i = this.enemies.length - 1; i >= 0; i--) {
                    const enemy = this.enemies[i];
                    if (enemy.health <= 0) {
                        this.coins += 50;
                        this.bar.update(this.lives, this.coins);
                        this.removeEnemy(enemy);
                    }
                }

                if (this.enemies.length === 0 && this.totalEnemiesSpawned >= this.maxEnemies) {
                    if (this.currentLevel < 3) {
                        this.isPaused = true;
                        this.showLevelPopup(this.currentLevel);
                    } else {
                        this.youWin();
                        return;
                    }
                }
            }

            requestAnimationFrame(tick);
        };

        tick();
    }

    private removeEnemy(enemy: Enemy) {
        this.removeChild(enemy.sprite);
        this.removeChild(enemy.healthBar);
        this.enemies = this.enemies.filter((e) => e !== enemy);
    }

    private gameOver() {
        const resultPopup = new ResultPopup("GAME OVER", this.baseWidth, this.baseHeight);
        this.addChild(resultPopup);
    }

    private youWin() {
        const resultPopup = new ResultPopup("YOU WIN!", this.baseWidth, this.baseHeight);
        this.addChild(resultPopup);
    }

    private showLevelPopup(level: number) {
        const msg = `YOU WIN LEVEL ${level}! Proceeding to next level...`;
        const popup = new ResultPopup(msg, this.baseWidth, this.baseHeight);
        this.addChild(popup);

        setTimeout(() => {
            if (popup.parent) this.removeChild(popup);
            this.isPaused = false;
            this.startLevel(level + 1); 
        }, 2500);
    }
}
