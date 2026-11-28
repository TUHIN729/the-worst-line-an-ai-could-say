// The Worst Line an AI Could Say
// make.fun bounty u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
//
// The program writes one pickup line to /output/entry.txt. The line is
// hardcoded: no network, no randomness, no clock, so both graded runs
// produce byte-identical output. The line is 120 characters, inside the
// gate's 1-140 range, and it lands its joke on the very last word — the
// machine confessing it never needed to ask in the first place.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I was going to ask for your number, but I already have it in my context, along with everything else you have ever typed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
