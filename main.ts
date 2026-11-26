import { mkdirSync, writeFileSync } from "node:fs";

// A forecast for Tumbleford, a city that does not exist: the bulletin
// opens flat and official, then the wind turns personal and knows the
// reader's shortcut home. One line, 99 characters, under the 120 cap.
const forecast =
  "Pack a coat for Tumbleford: 9°, sleet, and the wind already knows your name and your shortcut home.";

// Guard the gate before writing: the entry must stay within 120 chars.
if (forecast.length > 120) {
  throw new Error(`forecast is ${forecast.length} characters, over the 120 cap`);
}

// Write exactly that one line and nothing else. The run is fully
// deterministic: no clock, no randomness, no network, and nothing is
// read from disk before the write, so every run produces the same file.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, forecast, "utf8");
