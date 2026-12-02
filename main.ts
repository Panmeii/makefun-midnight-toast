// Midnight Honey-Chilli Butter Toast — make.fun entry.
// Writes one short toast recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then verifies the written file itself against the
// competition gate (RULES.txt): UTF-8 text, 1-600 characters, not only
// whitespace; plus the brief's own rules: one slice of bread, at most
// four pantry ingredients, quantities and steps in order.
// Exits non-zero if any check fails. No dependencies, Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Honey-Chilli Butter Toast

Toast 1 thick slice of white bread until deep golden and crisp at the edges. Spread with 1 tbsp salted butter so it melts into every crumb. Drizzle 1 tsp runny honey over the top, scatter a pinch of chilli flakes, and finish with a pinch of flaky sea salt. Eat at once, while the butter is glossy, the honey is warm, and the sweet heat crackles against the crunch. Ready in 2 minutes — no pan, no washing-up.`;

// The four pantry ingredients (bread itself is the base, not counted).
const INGREDIENTS = [
  "salted butter",
  "runny honey",
  "chilli flakes",
  "flaky sea salt",
];

// Steps must appear in this order.
const STEP_MARKERS = ["Toast", "Spread", "Drizzle", "scatter", "finish", "Eat at once"];

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// --- Verification: read the file back from disk and check it. ---
const raw = readFileSync(outPath); // bytes, as written
const text = raw.toString("utf8");
// UTF-8 round-trip: re-encoding must reproduce the exact bytes.
if (Buffer.from(text, "utf8").compare(raw) !== 0) {
  fail("entry.txt is not valid UTF-8 text");
}
if (text.length < 1 || text.length > 600) {
  fail(`entry.txt is ${text.length} characters, must be 1-600`);
}
if (text.trim().length === 0) {
  fail("entry.txt is only whitespace");
}
if (text !== RECIPE) {
  fail("entry.txt read back does not match the recipe exactly");
}
// One slice of bread, stated once.
const sliceMentions = (text.match(/1 thick slice/g) || []).length;
if (sliceMentions !== 1) {
  fail(`expected exactly 1 slice mention, found ${sliceMentions}`);
}
if (/2 slices|two slices|another slice/i.test(text)) {
  fail("recipe must start from a single slice of bread");
}
// At most four pantry ingredients, and every listed one is present.
if (INGREDIENTS.length > 4) {
  fail(`too many pantry ingredients: ${INGREDIENTS.length}`);
}
for (const ingredient of INGREDIENTS) {
  if (!text.toLowerCase().includes(ingredient)) {
    fail(`ingredient missing from text: ${ingredient}`);
  }
}
// Exactly one slice in total: the word "slice" must occur once, so no
// second slice can sneak in under different wording.
const sliceWords = (text.toLowerCase().match(/\bslice\b/g) || []).length;
if (sliceWords !== 1) {
  fail(`expected exactly 1 use of the word "slice", found ${sliceWords}`);
}
// All four pantry ingredients must be present, counted distinctly.
const foundIngredients = INGREDIENTS.filter((i) =>
  text.toLowerCase().includes(i),
).length;
if (foundIngredients !== INGREDIENTS.length) {
  fail(`expected all ${INGREDIENTS.length} pantry ingredients, found ${foundIngredients}`);
}
// The recipe must state its speed: ready in 2 minutes.
if (!/ready in 2 minutes/i.test(text)) {
  fail('recipe must state "Ready in 2 minutes"');
}
// Steps in order, quantities present.
let lastIndex = -1;
for (const marker of STEP_MARKERS) {
  const index = text.indexOf(marker, lastIndex + 1);
  if (index === -1) fail(`step missing or out of order: ${marker}`);
  lastIndex = index;
}
for (const quantity of ["1 tbsp", "1 tsp", "a pinch"]) {
  if (!text.includes(quantity)) fail(`quantity missing: ${quantity}`);
}

console.log(`wrote ${outPath} (${text.length} characters, verified OK)`);
console.log(`1 slice of bread, ${INGREDIENTS.length} pantry ingredients: ${INGREDIENTS.join(", ")}`);
