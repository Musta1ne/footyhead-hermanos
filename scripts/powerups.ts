import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { POWERUP_DISPLAY, POWERUP_TYPES, type PowerupType } from "../client/src/game/powerups";

// Icon heights are in game pixels. Export at twice the display resolution.
const icons: Record<PowerupType, [file: string, height: number, angle?: number]> = {
  bombs: ["bomb.svg", 44],
  "dull-ball": ["football.svg", 32],
  "big-ball": ["football.svg", 46],
  "bouncy-ball": ["football.svg", 32],
  "small-ball": ["football.svg", 21],
  streaker: ["fan.svg", 44],
  "speed-up": ["bolt.svg", 49],
  "speed-down": ["bolt.svg", 49],
  "jump-up": ["spring.svg", 42],
  "jump-down": ["spring.svg", 42],
  "ice-opponent": ["ice.png", 41],
  "ice-self": ["ice.png", 41],
  "goal-big": ["goal.svg", 44],
  "goal-small": ["goal.svg", 27],
  grow: ["arrow.svg", 45],
  shrink: ["arrow.svg", 31, 180],
  "leg-opponent": ["cast.png", 38, 10],
  "leg-self": ["cast.png", 38, 10],
};

async function render() {
  const directory = "client/public/assets/powerups";
  await mkdir(directory, { recursive: true });
  for (const color of ["green", "yellow", "red"]) {
    await sharp(`art/powerups/frames/${color}.svg`)
      .resize(144, 144).png().toFile(`${directory}/frame-${color}.png`);
  }
  for (const type of POWERUP_TYPES) {
    const { beneficial } = POWERUP_DISPLAY[type];
    const color = beneficial === null ? "yellow" : beneficial ? "green" : "red";
    const [file, height, angle = 0] = icons[type];
    const source = sharp(`art/powerups/icons/${file}`)
      .resize({ height: height * 2 })
      .rotate(angle, { background: "transparent" })
      .png();
    if (type === "dull-ball") source.modulate({ brightness: 0.7, saturation: 0 });
    if (type === "bouncy-ball") source.linear([0.8, 0.32, 0.94, 1], [32, 0, 15, 0]);
    const icon = await source.toBuffer();
    await sharp({ create: { width: 144, height: 144, channels: 4, background: "transparent" } })
      .composite([{ input: icon, gravity: "center" }])
      .png().toFile(`${directory}/icon-${type}.png`);
    if (type === "bombs" || type === "streaker") {
      await sharp(icon).toFile(`${directory}/${type}-sprite.png`);
    }
    await sharp(`art/powerups/frames/${color}.svg`)
      .resize(144, 144)
      .composite([{ input: icon, gravity: "center" }])
      .png().toFile(`${directory}/${type}.png`);
  }

  const rows: PowerupType[][] = [
    ["speed-up", "jump-up", "ice-opponent", "goal-big", "grow", "leg-opponent"],
    ["speed-down", "jump-down", "ice-self", "goal-small", "shrink", "leg-self"],
    ["bombs", "dull-ball", "big-ball", "bouncy-ball", "small-ball", "streaker"],
  ];
  await sharp({ create: { width: 1020, height: 510, channels: 3, background: "#263c36" } })
    .composite(rows.flatMap((row, y) => row.map((type, x) => ({
      input: `${directory}/${type}.png`, left: 13 + 170 * x, top: 13 + 170 * y,
    }))))
    .png().toFile("art/powerups/preview.png");
}

void render();
