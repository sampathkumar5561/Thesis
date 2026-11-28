// Area-data check. Run with: node tests/area-check.js
// Verifies that the data matches the totals stated in the thesis area programme (v2).
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const src = fs.readFileSync(path.join(__dirname, "..", "js", "data.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const P = sandbox.window.PROJECT;

let failures = 0;
function check(name, actual, expected) {
  const ok = actual === expected;
  if (!ok) failures++;
  console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : ` (got ${actual}, expected ${expected})`));
}

// 1. Each zone subtotal equals the sum of its spaces (computed here, not trusted from the file)
const zoneTotals = P.areaProgram.map((z) => ({ name: z.name, total: z.spaces.reduce((a, s) => a + s[1], 0) }));
zoneTotals.forEach((z) => console.log(`      ${z.name}: ${z.total} sqm`));

// Known subtotals from the thesis (Table 5.1 / Annexure E)
const expected = {
  Threshold: 1012, Release: 2023, Immersion: 5279, Pause: 1012, Climax: 1214, Return: 1518,
};
Object.keys(expected).forEach((k) => {
  const z = zoneTotals.find((x) => x.name === k);
  check(`${k} subtotal`, z && z.total, expected[k]);
});

// 2. Built-up total
const builtUp = zoneTotals.reduce((a, z) => a + z.total, 0);
check("Built-up total", builtUp, P.totals.builtUp);

// 3. Open area total
const open = P.openArea.reduce((a, s) => a + s[1], 0);
check("Open area total", open, P.totals.open);

// 4. Built-up + open equals site area
check("Built-up + open = site (sqm)", builtUp + open, P.site.sqm);

// 5. Ten acres is 40,469 sqm as stated
check("Site sqm stated", P.site.sqm, 40469);

// 6. Gallery areas match the Immersion gallery rows
const galleryRows = P.areaProgram.find((z) => z.name === "Immersion").spaces.filter((s) => /^Gallery \d/.test(s[0]));
check("Six gallery rows in Immersion", galleryRows.length, 6);
check("Gallery total (3,570)", P.galleries.reduce((a, g) => a + g.area, 0), 3570);
P.galleries.forEach((g, i) => check(`Gallery ${g.no} area matches area programme`, g.area, galleryRows[i][1]));

// 7. Intensity values exist for every stage
check("Intensity values = stages", P.intensity.length, P.stages.length);

console.log(failures === 0 ? "\nAll checks passed." : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
