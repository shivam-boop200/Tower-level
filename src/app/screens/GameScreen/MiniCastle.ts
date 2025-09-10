/* eslint-disable prettier/prettier */
import { Container, Graphics } from "pixi.js";

export class MiniCastle extends Container {
    constructor() {
        super();

        const wallColor = 0xC19A6B;
        const doorColor = 0x3B2F2F;
        const flagColor = 0xFF0000;

        const centerTower = new Graphics();
        centerTower.beginFill(wallColor);
        centerTower.drawRect(0, 0, 60, 100);
        centerTower.endFill();
        centerTower.x = 40;
        centerTower.y = 0;
        this.addChild(centerTower);

        const leftTower = new Graphics();
        leftTower.beginFill(wallColor);
        leftTower.drawRect(0, 0, 40, 70);
        leftTower.endFill();
        leftTower.x = 0;
        leftTower.y = 30;
        this.addChild(leftTower);

        const rightTower = new Graphics();
        rightTower.beginFill(wallColor);
        rightTower.drawRect(0, 0, 40, 70);
        rightTower.endFill();
        rightTower.x = 100;
        rightTower.y = 30;
        this.addChild(rightTower);

        this.createBattlements(centerTower, 4, 15, 10);
        this.createBattlements(leftTower, 3, 12, 10);
        this.createBattlements(rightTower, 3, 12, 10);

        const door = new Graphics();
        door.beginFill(doorColor);
        door.drawRoundedRect(0, 0, 30, 45, 5);
        door.endFill();
        door.x = 55;
        door.y = 55;
        this.addChild(door);

        const window = new Graphics();
        window.beginFill(0x000000);
        window.drawRoundedRect(0, 0, 10, 15, 3);
        window.endFill();
        window.x = 70;
        window.y = 20;
        this.addChild(window);

        this.createFlag(65, -15, flagColor);
        this.createFlag(10, 15, flagColor); 
        this.createFlag(110, 15, flagColor);
    }

    private createBattlements(tower: Graphics, count: number, width: number, height: number) {
        const spacing = tower.width / count;
        for (let i = 0; i < count; i++) {
            const block = new Graphics();
            block.beginFill(0xA0522D);
            block.drawRect(0, 0, width, height);
            block.endFill();
            block.x = tower.x + i * spacing;
            block.y = tower.y - height;
            this.addChild(block);
        }
    }

    private createFlag(x: number, y: number, color: number) {
        const pole = new Graphics();
        pole.beginFill(0x000000);
        pole.drawRect(0, 0, 2, 15);
        pole.endFill();
        pole.x = x;
        pole.y = y;
        this.addChild(pole);

        const flag = new Graphics();
        flag.beginFill(color);
        flag.moveTo(0, 0);
        flag.lineTo(10, 5);
        flag.lineTo(0, 10);
        flag.closePath();
        flag.endFill();
        flag.x = x + 2;
        flag.y = y;
        this.addChild(flag);
    }
}
