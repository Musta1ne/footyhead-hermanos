import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyInput, RULES, Simulation } from "../client/src/game/simulation";

// Exercise the real receive/update loop without a canvas or a browser.
const phaser = require.resolve("../client/node_modules/phaser");
require.cache[phaser] = {
  exports: { Scene: class {}, Input: { Keyboard: { JustDown: () => false } } },
} as NodeModule;
const { Game } = require("../client/src/game/scenes/Game");
delete require.cache[phaser];

test("el invitado procesa solo el estado más nuevo y limita el trabajo por cuadro", t => {
  const game = new Game();
  const host = new Simulation();
  const guest = new Simulation();
  t.after(() => { host.destroy(); guest.destroy(); });
  Object.assign(globalThis, { document: { hidden: false } });
  t.after(() => { Reflect.deleteProperty(globalThis, "document"); });
  const label = { setText: () => label, setVisible: () => label, setColor() {}, setAlpha() {} };
  Object.assign(game, {
    sim: guest, peer: { ready: true, send() {} },
    keys: { left: { isDown: true }, right: {}, jump: {}, kick: {} },
    status: label, pingText: label, networkText: label, scoreText: label, clockText: label,
    replayButton: label, replayPanel: label, goalText: label, cornerScores: [], renderBodies() {},
  });
  const state = () => ({ type: "state", state: host.snapshot() });
  game.receive(state());
  const restore = t.mock.method(guest, "restore");
  const step = t.mock.method(guest, "step");
  const queue = [];
  for (let frame = 1; frame <= 60; frame++) {
    const before = step.mock.callCount();
    host.step(emptyInput(), { ...emptyInput(), seq: Math.max(0, frame - 30) });
    if (frame % 2 === 0) queue.push(state());
    if (frame % 10 === 0) {
      for (const message of queue) game.receive(message);
      game.receive(queue[0]); // Paquete atrasado.
      queue.length = 0;
    }
    game.update(0, RULES.stepMs);
    assert.ok(step.mock.callCount() - before <= 13);
  }
  assert.deepEqual(restore.mock.calls.map(call => call.arguments[0].tick), [0, 10, 20, 30, 40, 50, 60]);
  assert.equal(guest.inputs[1].seq, 60);
  assert.equal(guest.inputs[1].direction, -1);
});
