import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
let n = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (!e.isDirectory()) continue;
    if (e.name.startsWith("__next.")) {
      (function copy(sub, prefix) {
        for (const f of fs.readdirSync(sub, { withFileTypes: true })) {
          const fp = path.join(sub, f.name);
          const name = `${prefix}.${f.name}`;
          if (f.isDirectory()) copy(fp, name);
          else { fs.copyFileSync(fp, path.join(dir, name)); n++; }
        }
      })(p, e.name);
    } else walk(p);
  }
})(OUT);
console.log(`flatten-rsc: wrote ${n} dotted payload copies in ${OUT}`);
