import test from "node:test";
import assert from "node:assert/strict";
import {
  STATION_WIDTH,
  stationKinds,
  storyFrame,
  storyPosition,
  type StoryFrame,
} from "../src/lib/story-motion";

const kinds = [...stationKinds];
const value = (frame: StoryFrame, name: `--${string}`) =>
  Number.parseFloat(frame.vars[name]);

test("story position follows the chapter at the reading line", () => {
  const chapters = [
    { top: -900, height: 800 },
    { top: -100, height: 800 },
    { top: 700, height: 800 },
  ];
  assert.equal(storyPosition(chapters, 300), 1.5);
  assert.equal(storyPosition([{ top: 400, height: 800 }], 300), 0);
  assert.equal(
    storyPosition(
      chapters.map((c) => ({ ...c, top: c.top - 5000 })),
      300,
    ),
    3,
  );
});

test("the crew waves, walks in, repairs the appliance and cheers", () => {
  const welcome = storyFrame(0.3, kinds);
  assert.equal(welcome.status, "ready");
  assert.equal(welcome.vars["--world-x"], "0px");
  assert.ok(value(welcome, "--l-arm-f") < -100);

  const arriving = storyFrame(1.1, kinds);
  assert.equal(arriving.status, "arriving");
  assert.ok(value(arriving, "--world-x") < 0);
  assert.ok(value(arriving, "--world-x") > -STATION_WIDTH);

  const repairing = storyFrame(1.5, kinds);
  assert.equal(repairing.status, "repairing");
  assert.equal(repairing.vars["--world-x"], `${-STATION_WIDTH}px`);
  assert.equal(repairing.vars["--sparks"], "1");
  assert.equal(repairing.vars["--fixed"], "0");

  const fixed = storyFrame(1.9, kinds);
  assert.equal(fixed.status, "fixed");
  assert.equal(fixed.vars["--fixed"], "1");
  assert.equal(fixed.vars["--sparks"], "0");
  assert.ok(value(fixed, "--l-arm-f") < -100);
});

test("the lead climbs the ladder only for the wall-mounted AC", () => {
  const ac = kinds.indexOf("ac");
  assert.ok(value(storyFrame(ac + 0.5, kinds), "--lift") < -40);
  assert.equal(value(storyFrame(ac + 0.999, kinds), "--lift"), 0);
  const fridge = kinds.indexOf("fridge");
  assert.equal(value(storyFrame(fridge + 0.5, kinds), "--lift"), 0);
});

test("poses carry over from one chapter to the next without a jump", () => {
  for (let i = 1; i < kinds.length; i += 1) {
    const before = storyFrame(i - 1e-6, kinds);
    const after = storyFrame(i, kinds);
    for (const name of Object.keys(after.vars) as `--${string}`[]) {
      // Progress and the repair's state belong to each chapter.
      if (name === "--progress" || name === "--fixed") continue;
      assert.ok(
        Math.abs(value(before, name) - value(after, name)) < 1,
        `${name} jumps at chapter ${i}`,
      );
    }
  }
});

test("with reduced motion each chapter shows its finished repair, still", () => {
  const frame = storyFrame(2.1, kinds, true);
  assert.equal(frame.status, "fixed");
  assert.equal(frame.vars["--world-x"], `${-2 * STATION_WIDTH}px`);
  assert.equal(frame.vars["--fixed"], "1");
  for (const name of ["--l-arm-f", "--l-leg-f", "--bob", "--lift"] as const) {
    assert.equal(value(frame, name), 0, name);
  }
  assert.equal(value(storyFrame(0.3, kinds, true), "--l-arm-f"), 0);
});

test("positions past either end stay on the first and last chapters", () => {
  assert.equal(storyFrame(-1, kinds).active, 0);
  const end = storyFrame(kinds.length, kinds);
  assert.equal(end.active, kinds.length - 1);
  assert.equal(end.progress, 1);
});
