/* eslint-disable prettier/prettier */
import { Howl } from "howler";

export class SoundManager {
    private static backgroundSound: Howl;
    private static cannonSound: Howl;
    private static arrowSound: Howl;
    private static explosionSound: Howl;

    public static init() {
        this.backgroundSound = new Howl({
            src: ['assets/sounds/background.ogg'], 
            loop: true,
            volume: 0.1,
        });

        this.cannonSound = new Howl({
            src: ['assets/sound/cannon.ogg'],
            volume: 0.5,
        });

        this.arrowSound = new Howl({
            src: ['assets/sound/arrow.ogg'],
            volume: 0.5,
        });

        this.explosionSound = new Howl({
            src: ['assets/sound/explosion.ogg'],
            volume: 0.5,
        });
    }

    public static playBackgroundSound() {
        if (!this.backgroundSound) this.init();
        this.backgroundSound.play();
    }

    public static playCannonSound() {
        if (!this.cannonSound) this.init();
        this.cannonSound.play();
    }

    public static playArrowSound() {
        if (!this.arrowSound) this.init();
        this.arrowSound.play();
    }

    public static playExplosionSound() {
        if (!this.explosionSound) this.init();
        this.explosionSound.play();
    }
}
