// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
//
// Candidates drafted:
// 1. "I did not knock it over. I ran a gravity audit, it failed, and frankly
//    that shelf has been lying to you for months."
//    Strong seed: denial, fake-official audit, blame shifted to furniture.
//    Weakness: "it" is vague and "lying to you" explains the joke too much.
// 2. "It was staring at me from the edge, so I promoted it to floor decor.
//    You're welcome, the room needed a surprise."
//    Good unrepentant cat, but "floor decor" is a familiar joke shape.
// 3. "I only tapped it to check if it was load-bearing. It wasn't, and
//    honestly your table owes me an apology."
//    Concrete test, decent twist, but the apology tag is softer.
// 4. "That glass had been sitting there acting unbreakable for weeks. I
//    simply fact-checked it, twice, with my paw."
//    Concrete and catlike; "twice" is funny, but it admits the crime.
// 5. "I moved it to the floor for easier access. The shattering was just it
//    applauding my interior design."
//    Quotable, but the cat sounds like a decorator more than a culprit.
//
// Why the shipped line wins: it keeps candidate 1's gravity-audit denial,
// borrows candidate 4's concrete glass so the scene is visible, then lands
// the sharpest twist last: the shelf is not just blamed, it is accused of
// knowing and staying silent, like an accomplice. The cat never apologizes,
// never admits a paw was involved, and the final clause reframes the whole
// accident as a cover-up the human was the last to hear about.
//
// Revision: added the comma after "frankly" so the accusation against the
// shelf lands with a deliberate pause, like the cat is choosing its words
// in a deposition rather than confessing to anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I didn't knock it over. I audited gravity, the glass failed inspection, and frankly, your shelf knew all along and said nothing.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
