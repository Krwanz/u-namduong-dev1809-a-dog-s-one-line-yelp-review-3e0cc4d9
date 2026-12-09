// A Dog's One-Line Yelp Review — u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// Writes one single-line Yelp review, written by a dog about the vacuum,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The vacuum earns four stars: it roars, smells of burnt dust, eats my socks, and never shares a crumb — the fifth star is lost inside it, next to my favorite sock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
