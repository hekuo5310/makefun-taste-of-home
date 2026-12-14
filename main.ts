// Taste of Home: One Line, One Trick — make.fun entry (u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4).
// Writes the entry text (182 characters, cap 200) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Grandma's tomato-and-egg noodles: scramble the eggs in the oil the tomatoes just fried in, then a pinch of sugar and a splash of noodle water \u2014 glossy, sweet-sour, unmistakably home.";

if ([...ENTRY].length > 200) throw new Error("entry over 200 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
