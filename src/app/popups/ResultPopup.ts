/* eslint-disable prettier/prettier */
import { Container, Graphics, Text } from "pixi.js";

export class ResultPopup extends Container {
    constructor(message: string, width: number, height: number) {
        super();

        const overlay = new Graphics();
        overlay.beginFill(0x000000, 0.7);
        overlay.drawRect(0, 0, width, height);
        overlay.endFill();
        this.addChild(overlay);

        const resultText = new Text(message, {
            fill: 0xffffff,
            fontSize: 80,
            fontWeight: "bold",
        });
        resultText.anchor.set(0.5);
        resultText.x = width / 2;
        resultText.y = height / 2;
        this.addChild(resultText);
    }
}
