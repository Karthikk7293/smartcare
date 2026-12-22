import test from "node:test";
import assert from "node:assert/strict";
import {
  crewAt,
  roomFrame,
  roomProgress,
  stationKinds,
  type RoomFrame,
} from "../src/lib/story-motion";

const value = (frame: RoomFrame, name: `--${string}`) =>
  Number.parseFloat(frame.vars[name]);

test("a scene's progress follows its middle up the screen", () => {
  assert.equal(roomProgress(800, 400, 1000), 0);
  assert.equal(roomProgress(300, 400, 1000), 0.5);
  assert.equal(roomProgress(-600, 400, 1000), 1);
  assert.equal(roomProgress(2000, 400, 1000), 0);
  // Below a 200px header, halfway is the middle of the remaining 800px.
  assert.equal(roomProgress(400, 400, 1000, 200), 0.5);
});

test("the crew walks in from off screen, repairs the washer and high-fives", () => {
  const offScreen = roomFrame("washer", 0, { edge: 300 });
  assert.equal(offScreen.status, "arriving");
  // The lead starts past the screen edge, 300 units beyond the scene.
  assert.ok(crewAt.washer.lead + value(offScreen, "--walk-x") < -300);
  assert.equal(offScreen.vars["--carry"], "1");

  const repairing = roomFrame("washer", 0.5);
  assert.equal(repairing.status, "repairing");
  assert.equal(repairing.vars["--walk-x"], "0px");
  assert.equal(repairing.vars["--fixed"], "0");
  // Toolbox down, on one knee, the door open, the puddle half wiped.
  assert.equal(repairing.vars["--carry"], "0");
  assert.ok(value(repairing, "--a-y") > 40);
  assert.equal(repairing.vars["--open"], "1");
  assert.ok(value(repairing, "--wipe") < 0.5);

  const fixed = roomFrame("washer", 0.76);
  assert.equal(fixed.status, "fixed");
  assert.equal(fixed.vars["--fixed"], "1");
  assert.equal(fixed.vars["--open"], "0");
  assert.equal(fixed.vars["--wipe"], "0");
  // The lead has turned back to the helper, and both hands are up.
  assert.equal(fixed.vars["--a-turn"], "-1");
  assert.ok(value(fixed, "--a-sf") < -140);
  assert.ok(value(fixed, "--b-sf") < -140);
});

test("whoever stands deepest in the scene still starts off screen", () => {
  const { lead, helper } = crewAt.ac;
  assert.ok(helper > lead);
  const offScreen = roomFrame("ac", 0, { edge: 120 });
  assert.ok(helper + value(offScreen, "--walk-x") < -120);
});

test("the lead climbs the ladder only for the wall-mounted AC", () => {
  assert.ok(value(roomFrame("ac", 0.5), "--a-y") < -50);
  assert.equal(value(roomFrame("ac", 1), "--a-y"), 0);
  for (let i = 0; i <= 100; i += 1) {
    assert.ok(value(roomFrame("fridge", i / 100), "--a-y") >= 0);
  }
});

test("once the purifier is fixed, the glass fills", () => {
  assert.equal(roomFrame("purifier", 0.5).vars["--fill"], "0");
  assert.ok(value(roomFrame("purifier", 0.5), "--part") > 0);
  assert.equal(roomFrame("purifier", 0.9).vars["--fill"], "1");
});

test("at the front door the lead waves, then the crew walks off screen", () => {
  const welcome = roomFrame("home", 0.3);
  assert.equal(welcome.status, "ready");
  assert.equal(welcome.vars["--walk-x"], "0px");
  assert.ok(value(welcome, "--a-sf") < -100);

  const gone = roomFrame("home", 0.95, { edge: 200 });
  assert.equal(gone.status, "arriving");
  // The helper, at the back, ends past the far side (800) and the screen edge.
  assert.ok(crewAt.home.helper + value(gone, "--walk-x") > 800 + 200);
});

test("every pose changes smoothly as a room scrolls past", () => {
  for (const kind of stationKinds) {
    let last = roomFrame(kind, 0);
    for (let i = 1; i <= 1000; i += 1) {
      const next = roomFrame(kind, i / 1000);
      for (const name of Object.keys(next.vars) as `--${string}`[]) {
        // The toolbox swaps from hand to floor at the bottom of a crouch.
        if (name === "--carry") continue;
        const limit = name === "--walk-x" ? 20 : 12;
        assert.ok(
          Math.abs(value(next, name) - value(last, name)) < limit,
          `${kind}: ${name} jumps at ${i / 1000}`,
        );
      }
      last = next;
    }
  }
});

test("with reduced motion each room holds its finished repair, still", () => {
  for (const kind of stationKinds) {
    const held = roomFrame(kind, 0, { reducedMotion: true });
    assert.equal(held.vars["--walk-x"], "0px", kind);
    for (const progress of [0.3, 0.6, 0.9]) {
      assert.deepEqual(
        roomFrame(kind, progress, { reducedMotion: true }),
        held,
        `${kind} at ${progress}`,
      );
    }
    if (kind === "home") {
      assert.equal(held.status, "ready");
    } else {
      assert.equal(held.status, "fixed", kind);
      assert.equal(held.vars["--fixed"], "1", kind);
    }
  }
});
