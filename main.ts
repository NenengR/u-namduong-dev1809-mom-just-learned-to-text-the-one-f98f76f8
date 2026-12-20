import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const message =
  "ITS MOM. IF THIS TEXT ARRIVES, CALL THE LANDLINE SO I KNOW. DINNER IS SUNDAY. DO NOT TEXT BACK, IT COSTS. LOVE MOM";
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, message, "utf8");
