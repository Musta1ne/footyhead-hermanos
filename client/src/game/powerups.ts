export const POWERUP_TYPES = [
  "speed-up", "speed-down", "jump-up", "jump-down",
  "ice-opponent", "ice-self", "goal-big", "goal-small",
  "grow", "shrink", "leg-self", "leg-opponent",
  "bombs", "dull-ball", "big-ball", "bouncy-ball", "small-ball", "streaker",
] as const;

export type PowerupType = typeof POWERUP_TYPES[number];
export type EffectGroup = "speed" | "jump" | "ice" | "goal" | "size" | "leg" | "ball-size" | "bounce" | "bombs" | "streaker";
export type Powerup = { id: number; type: PowerupType; x: number; y: number; remainingTicks: number };
export type ActiveEffect = { type: PowerupType; target: 1 | 2; remainingTicks: number };

export const POWERUP_RULES = {
  spawnTicks: 8 * 60,
  lifeTicks: 13 * 60,
  effectTicks: 10 * 60,
  iceEffectTicks: 5 * 60,
  maxVisible: 3,
  radius: 36,
  speedUp: 1.4,
  speedDown: 0.6,
  jumpUp: 1.3,
  jumpDown: 0.7,
  goalBig: 1.4,
  goalSmall: 0.7,
  grow: 1.35,
  shrink: 0.75,
  bigKickDuration: 1.25,
} as const;

export const POWERUP_DISPLAY: Record<PowerupType, {
  label: string; beneficial: boolean | null; activeLabel?: string; activeHarmful?: boolean;
}> = {
  bombs: { label: "Bombas", beneficial: null },
  "dull-ball": { label: "Poco pique", beneficial: null },
  "big-ball": { label: "Pelota grande", beneficial: null },
  "bouncy-ball": { label: "Superpique", beneficial: null },
  "small-ball": { label: "Pelota chica", beneficial: null },
  streaker: { label: "Invasor", beneficial: null },
  "speed-up": { label: "Velocidad +", beneficial: true },
  "speed-down": { label: "Velocidad −", beneficial: false },
  "jump-up": { label: "Salto +", beneficial: true },
  "jump-down": { label: "Salto −", beneficial: false },
  "ice-opponent": { label: "Congelar rival", beneficial: true, activeLabel: "Congelado", activeHarmful: true },
  "ice-self": { label: "Congelarte", beneficial: false, activeLabel: "Congelado" },
  "goal-big": { label: "Arco grande", beneficial: true, activeHarmful: true },
  "goal-small": { label: "Arco chico", beneficial: false, activeHarmful: false },
  "grow": { label: "Crecer", beneficial: true },
  "shrink": { label: "Achicarse", beneficial: false },
  "leg-self": { label: "Pierna rota", beneficial: false, activeLabel: "Sin patada" },
  "leg-opponent": { label: "Romper pierna rival", beneficial: true, activeLabel: "Sin patada", activeHarmful: true },
};

export function isPowerupType(value: unknown): value is PowerupType {
  return typeof value === "string" && POWERUP_TYPES.includes(value as PowerupType);
}

export function effectGroup(type: PowerupType): EffectGroup {
  if (type.startsWith("speed")) return "speed";
  if (type.startsWith("jump")) return "jump";
  if (type.startsWith("ice")) return "ice";
  if (type.startsWith("goal")) return "goal";
  if (type === "grow" || type === "shrink") return "size";
  if (type === "big-ball" || type === "small-ball") return "ball-size";
  if (type === "dull-ball" || type === "bouncy-ball") return "bounce";
  if (type === "bombs" || type === "streaker") return type;
  return "leg";
}

export function isFieldEffect(group: EffectGroup) {
  return group === "ball-size" || group === "bounce" || group === "bombs" || group === "streaker";
}

export function effectDurationTicks(type: PowerupType): number {
  // Reference timers count 30 Hz frames. Each pair shares its own clock.
  switch (effectGroup(type)) {
    case "bombs": return 700 * 2;
    case "streaker": return 1000 * 2;
    case "ball-size": return 400 * 2;
    case "bounce": return 200 * 2;
    case "ice": return POWERUP_RULES.iceEffectTicks;
    default: return POWERUP_RULES.effectTicks;
  }
}

export function seedFromRoom(pin: string): number {
  let hash = 2166136261;
  for (const char of pin) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0 || 1;
}
