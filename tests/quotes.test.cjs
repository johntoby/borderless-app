const assert = require("node:assert/strict");
const test = require("node:test");
const { chooseRandomIndex, filterByCategory, verses } = require("../quotes.js");

test("the verse collection contains complete entries", () => {
  assert.ok(verses.length > 0);
  assert.ok(verses.every((verse) => verse.text && verse.reference && verse.category));
});

test("category filtering returns only matching verses", () => {
  const peaceVerses = filterByCategory(verses, "Peace");

  assert.equal(peaceVerses.length, 3);
  assert.ok(peaceVerses.every((verse) => verse.category === "Peace"));
  assert.deepEqual(filterByCategory(verses, "Unknown"), []);
});

test("random selection never repeats the current verse", () => {
  assert.equal(chooseRandomIndex(4, 2, () => 0), 0);
  assert.equal(chooseRandomIndex(4, 1, () => 0.99), 3);
});

test("random selection handles a single verse and rejects invalid input", () => {
  assert.equal(chooseRandomIndex(1, 0), 0);
  assert.throws(() => chooseRandomIndex(0, 0), RangeError);
  assert.throws(() => chooseRandomIndex(2, 2), RangeError);
  assert.throws(() => chooseRandomIndex(2, 0, () => 1), RangeError);
});
