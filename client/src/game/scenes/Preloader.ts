import { Scene } from "phaser";
import { EventBus } from "../EventBus";
import type { MatchMode } from "../match-mode";
import { POWERUP_TYPES } from "../powerups";

export class Preloader extends Scene {
  gamePin: { pin: string };
  constructor() {
    super("Preloader");
  }

  init() {
    //  A simple progress bar. This is the outline of the bar.
    this.add.text(512, 315, "PREPARANDO LA CANCHA", { fontFamily: "Impact, Arial Black, sans-serif", fontSize: 32, color: "#28532c" }).setOrigin(0.5);
    this.add.rectangle(512, 384, 468, 32, 0xd6dfc8).setStrokeStyle(3, 0xfff5da);

    //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
    const bar = this.add.rectangle(512 - 230, 384, 4, 26, 0x638638).setOrigin(0, 0.5);

    //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
    this.load.on("progress", (progress: number) => {
      //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
      bar.width = 4 + 460 * progress;
    });
  }

  preload() {
    //  Load the assets for the game - Replace with your own assets
    this.load.setBaseURL("/assets");

    this.load.image("football", "/images/1.png");
    this.load.image("ground", "/images/2.png");
    this.load.image("goal", "/images/11.png");
    this.load.image("bandaged-foot", "images/bandaged-foot.png");
    this.load.image("ice-cube", "images/ice-cube.png");
    this.load.image("boot-1", "/images/20.png");
    this.load.image("boot-2", "/images/22.png");
    this.load.image("sprite-1", "/images/100.png");
    this.load.image("sprite-2", "/images/101.png");
    this.load.image("bombs-sprite", "powerups/bombs-sprite.png");
    this.load.image("streaker-sprite", "powerups/streaker-sprite.png");
    for (const type of POWERUP_TYPES) {
      this.load.image(`powerup-${type}`, `powerups/${type}.png`);
      this.load.image(`icon-${type}`, `powerups/icon-${type}.png`);
    }
    for (const color of ["green", "yellow", "red"]) {
      this.load.image(`frame-${color}`, `powerups/frame-${color}.png`);
    }

    for (const sound of ["bounce", "kick", "pickup", "goal", "crossbar", "whistle"]) {
      this.load.audio(sound, `sounds/${sound}.wav`);
    }

    this.load.json("shapes", "/json/shapes.json");
  }

  create() {
    EventBus.once("room-ready", (data: { pin: string; roomId: string; mode: MatchMode }) => {
      this.scene.start("Game", data);
    });
    EventBus.emit("current-scene-ready", this);
  }
}
