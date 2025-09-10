/* eslint-disable prettier/prettier */
import { Graphics, Container } from "pixi.js";

export class Tree {
    public container: Container;

    constructor(x: number, y: number) {
        this.container = new Container();
        this.container.x = x;
        this.container.y = y;

        this.drawTrunk();
        this.drawLeaves();
    }

    private drawTrunk() {
        const trunk = new Graphics();
        trunk.beginFill(0x8B4513);  
        trunk.drawRect(-10, 0, 20, 60);  
        trunk.endFill();

        this.container.addChild(trunk);
    }

    private drawLeaves() {
        const leaves = new Graphics();
        leaves.beginFill(0x00AA00);  

        leaves.drawCircle(0, -20, 30);
        leaves.drawCircle(-25, -10, 25);
        leaves.drawCircle(25, -10, 25);

        leaves.endFill();

        this.container.addChild(leaves);
    }

    // Static helper to create default trees for MainScreen
    public static createDefaultTrees(height: number): Tree[] {
        return [
            new Tree(300, height / 7 + 50),
            new Tree(600, height / 12 + 190),
            new Tree(900, height / 20 + 140),
            new Tree(1200, height / 2 + 340),
            new Tree(1500, height / 6 + 200),
            new Tree(1800, height / 2 + 40),
            new Tree(700, height / 2 + 140),
        ];
    }
}
