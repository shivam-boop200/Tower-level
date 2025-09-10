/* eslint-disable prettier/prettier */
import { Container, Graphics, Text } from "pixi.js";

export class Bar extends Container {
    private hudContainer: Container;
    private heartText: Text;
    private coinText: Text;
    private skullText: Text;

    private lives: number;
    private coins: number;

    constructor(lives: number = 3, coins: number = 0) {
        super();

        this.lives = lives;
        this.coins = coins;

        this.hudContainer = new Container();
        this.addChild(this.hudContainer);

        const hudBg = new Graphics();
        hudBg.beginFill(0x000000, 0.4);
        hudBg.drawRoundedRect(400, 10, 500, 50, 10);
        hudBg.endFill();
        this.hudContainer.addChild(hudBg);

        this.heartText = new Text(`❤ ${this.lives}`, {
            fill: 0xff0000,
            fontSize: 20,
        });
        this.heartText.position.set(420, 20);
        this.hudContainer.addChild(this.heartText);

        this.coinText = new Text(`🪙 ${this.coins}`, {
            fill: 0xffff00,
            fontSize: 20,
        });
        this.coinText.position.set(550, 20);
        this.hudContainer.addChild(this.coinText);

        this.skullText = new Text(`💀 1/4`, {
            fill: 0xffffff,
            fontSize: 20,
        });
        this.skullText.position.set(700, 20);
        this.hudContainer.addChild(this.skullText);
    }

    public update(lives: number, coins: number) {
        this.heartText.text = `❤ ${lives}`;
        this.coinText.text = `🪙 ${coins}`;
    }
}
