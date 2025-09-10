/* eslint-disable prettier/prettier */
import { Container, Sprite, Text, TextStyle, Graphics, Texture } from "pixi.js";
import { getEngine } from "../../getEngine";
import { MainScreen } from "./MainScreen";
import { SettingsPopup } from "../../popups/SettingsPopup";

export class MenuScreen extends Container {
    public static assetBundles = ['main'];

    private mainImage: Sprite;
    private welcomeText: Text;
    private playButton: Graphics;
    private playButtonText: Text;
    private settingsButton: Graphics;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    constructor(_width: number = window.innerWidth, _height: number = window.innerHeight) {
        super();
        const engine = getEngine();

        const texture = Texture.from('logo-white.svg');
        this.mainImage = new Sprite(texture);
        this.mainImage.anchor.set(0.5);
        this.addChild(this.mainImage);

        const style = new TextStyle({
            fontFamily: 'Arial',
            fontSize: 36,
            fill: 'white',
            align: 'center',
        });

        this.welcomeText = new Text('Welcome in Menu', style);
        this.welcomeText.anchor.set(0.5);
        this.addChild(this.welcomeText);

        this.playButton = new Graphics();
        this.playButton.interactive = true;
        this.playButton.cursor = "pointer";
        this.addChild(this.playButton);

        this.playButtonText = new Text('PLAY', new TextStyle({
            fontFamily: 'Arial',
            fontSize: 24,
            fill: 'black',
            align: 'center',
        }));
        this.playButtonText.anchor.set(0.5);
        this.playButton.addChild(this.playButtonText);

        this.settingsButton = new Graphics();
        this.settingsButton.interactive = true;
        this.settingsButton.cursor = "pointer";
        this.addChild(this.settingsButton);

        const settingsIcon = new Text('⚙️', { fontSize: 28, align: 'center' });
        settingsIcon.anchor.set(0.5);
        this.settingsButton.addChild(settingsIcon);

        this.playButton.on('pointerdown', () => {
            engine.navigation.showScreen(MainScreen);
        });

        this.settingsButton.on('pointerdown', () => {
            if (!engine.navigation.currentPopup) {
                engine.navigation.presentPopup(SettingsPopup);
            }
        });

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    public resize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const centerX = width / 2;
        const centerY = height / 2;

        this.mainImage.x = centerX + 420;
        this.mainImage.y = centerY + 20;
        this.mainImage.scale.set(Math.min(width, height) / 700);

        this.welcomeText.x = centerX +400;
        this.welcomeText.y = centerY + 350;

        const buttonWidth = width * 0.3;
        const buttonHeight = 60;
        this.playButton.clear();
        this.playButton.beginFill(0x00ff00);
        this.playButton.drawRoundedRect(0, 0, buttonWidth, buttonHeight, 10);
        this.playButton.endFill();
        this.playButton.x = centerX +200;
        this.playButton.y = centerY + 450;

        this.playButtonText.x = buttonWidth / 2;
        this.playButtonText.y = buttonHeight / 2;

        const size = 50;
        this.settingsButton.clear();
        this.settingsButton.beginFill(0xffaa00);
        this.settingsButton.drawCircle(0, 0, size / 2);
        this.settingsButton.endFill();
        this.settingsButton.x = width - size + 620;
        this.settingsButton.y = size + 20;
    }
}
