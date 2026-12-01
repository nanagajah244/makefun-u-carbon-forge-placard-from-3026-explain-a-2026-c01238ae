// Placard from 3026 — museum wall card for a 2026 rice cooker.
// Writes exactly one sentence to /output/entry.txt (UTF-8, 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "A rice cooker: an electric pot that boiled rice measured in its own small plastic cup, clicked itself from cook to warm, and kept it steaming on the counter all day, because no 2026 household trusted anyone to watch rice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
