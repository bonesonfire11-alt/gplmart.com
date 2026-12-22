// Loads .env.local into process.env, then runs the script named in argv[2].
import fs from "node:fs";
try {
  for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
} catch {}
await import("./" + process.argv[2]);
