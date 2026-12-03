import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a two-sentence one-star review of Earth from a disappointed
// alien tourist, picked from 20 candidates by a pairwise knockout scored on
// the bounty's judge brief (alien POV first, then fresh-eyes amenity,
// specific grievance, deadpan delivery, verdict close).
// Runner-up, beaten in the final on the brief's second criterion (the bus
// timetable is a transport amenity, but the key card is the grievance a
// traveller actually logs at the front desk): "The bus timetable is
// decorative; the bus arrives when it feels like it, and the driver waves
// at the timetable as he passes. One star."
const LINE =
  "The key card demagnetises if you look at it wrong, and the front desk replaces it with the weary patience of people who have done this a hundred times today. One star.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-250 characters, at most two sentences, not only white
// space. Sentence count splits on . ! ? and ignores empty fragments, so
// abbreviations would count as fragments; the entry uses none.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`entry must be 1-250 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length > 2) {
    throw new Error(`entry must be at most two sentences, got ${sentences.length}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
