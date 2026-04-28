import test from "node:test";
import assert from "node:assert/strict";

import {
  CATEGORIES,
  DEFAULT_STATE,
  OPTIONS,
  characterPalette,
  createRandomState,
  normalizeStudioState
} from "../script.js";

test("all required customization categories exist", () => {
  assert.deepEqual(
    CATEGORIES.map((category) => category.label),
    ["Body", "Eyes", "Mouth", "Hair / Ears", "Outfit", "Accessories", "Background", "Dance"]
  );
});

test("normalizeStudioState falls back to default selections", () => {
  const normalized = normalizeStudioState({
    activeCategory: "unknown",
    selections: {
      body: "not-a-color",
      eyes: "heart",
      dance: "spin"
    },
    name: "Mochi"
  });

  assert.equal(normalized.activeCategory, DEFAULT_STATE.activeCategory);
  assert.equal(normalized.selections.body, DEFAULT_STATE.selections.body);
  assert.equal(normalized.selections.eyes, "heart");
  assert.equal(normalized.selections.dance, "spin");
  assert.equal(normalized.name, "Mochi");
});

test("createRandomState returns valid option ids for every category", () => {
  const randomState = createRandomState(DEFAULT_STATE);

  CATEGORIES.forEach(({ id }) => {
    const validIds = OPTIONS[id].map((option) => option.id);
    assert.ok(validIds.includes(randomState.selections[id]));
  });
});

test("characterPalette derives colors from selected body and outfit", () => {
  const palette = characterPalette(
    normalizeStudioState({
      selections: {
        ...DEFAULT_STATE.selections,
        body: "mint",
        outfit: "dress"
      }
    })
  );

  assert.equal(palette.body, "#91e8c8");
  assert.equal(palette.outfit, "#ff9fc7");
  assert.match(palette.bodyShade, /^#[0-9a-f]{6}$/);
});
