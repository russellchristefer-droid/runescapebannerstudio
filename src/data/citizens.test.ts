import assert from "node:assert/strict";
import test from "node:test";
import { streetTalk } from "./streetTalk.ts";
import { citizenForSpeaker } from "./citizens.ts";

test("a street face is that speaker, or it stays hidden", () => {
  const cases = [
    ["osrsape", "osrs", "Guard", "/stills/osrs/citizens/monkey-guard.png"],
    ["osrsape", "osrs", "Altar monkey", "/stills/osrs/citizens/awowogei.png"],
    ["osrsape", "osrs", "Dock ape", "/stills/osrs/citizens/karam.png"],
    ["osrsape", "osrs", "Monkey", "/stills/osrs/citizens/monkey.png"],
    ["apeatoll", "rs3", "Altar monkey", "/stills/rs3/citizens/awowogei.png"],
    ["apeatoll", "rs3", "Dock ape", "/stills/rs3/citizens/monkey.png"],
    ["marim", "rs3", "Altar monkey", "/stills/rs3/citizens/awowogei.png"],
    ["marim", "rs3", "Guard", "/stills/rs3/citizens/gorilla.png"],
    ["osrsgob", "osrs", "Goblin", "/stills/osrs/citizens/goblin.png"],
    ["osrsprif", "osrs", "Singer", "/stills/osrs/citizens/islwyn.png"],
    ["osrscani", "osrs", "Tanner", "/stills/osrs/citizens/werewolf.png"],
    ["osrslumbridge", "osrs", "Miller", undefined],
    ["osrsvarrock", "osrs", "Guard", undefined],
    ["osrsfalador", "osrs", "Smith", undefined],
  ] as const;
  for (const [id, game, speaker, src] of cases) {
    const face = citizenForSpeaker(id, game, speaker);
    assert.equal(face.src, src, `${game} ${id} ${speaker}`);
    if (src) assert.equal(face.role.toLowerCase(), speaker.toLowerCase());
  }
});

test("the five-minute slot does not swap the head", () => {
  const a = citizenForSpeaker("osrsape", "osrs", "Guard");
  const b = citizenForSpeaker("osrsape", "osrs", "Guard");
  assert.equal(a.src, b.src);
  assert.equal(a.src, "/stills/osrs/citizens/monkey-guard.png");
});

test("every voiced street line keeps its own face when the town has that people", () => {
  const towns = ["osrsape", "osrsgob", "osrsprif", "osrscani", "osrszanaris", "osrsmor", "apeatoll", "marim", "goblin", "prifddinas", "canifis"];
  for (const id of towns) {
    for (const game of ["osrs", "rs3"] as const) {
      const pool = streetTalk(id, game);
      if (pool[0]?.line === "Market’s open. Keep your bag closed." && pool.every((bit) => bit.speaker === "Local")) continue;
      for (const bit of pool) {
        const face = citizenForSpeaker(id, game, bit.speaker);
        assert.ok(face.src, `${game} ${id} ${bit.speaker} has no face`);
        assert.equal(face.role.toLowerCase(), bit.speaker.toLowerCase(), `${game} ${id} ${bit.speaker} showed ${face.role}`);
      }
    }
  }
});
