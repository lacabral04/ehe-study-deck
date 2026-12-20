// Builds ../index.html (one self-contained file) from app.html + data.js, after checking the question bank.
const fs = require("fs"), path = require("path");
const dir = __dirname;
const data = fs.readFileSync(path.join(dir, "data.js"), "utf8");
const { MODULES, BANK } = new Function(data + ";return {MODULES,BANK}")();
const errs = [], ids = new Set(), texts = new Set(), per = {};
for (const q of BANK) {
  if (ids.has(q.id)) errs.push("duplicate id " + q.id); ids.add(q.id);
  const t = q.q.toLowerCase().replace(/\W+/g, " ").trim();
  if (texts.has(t)) errs.push("duplicate text " + q.id); texts.add(t);
  if (!(q.m >= 1 && q.m <= 12)) errs.push("bad module " + q.id);
  if (!Array.isArray(q.c) || q.c.length !== 4) errs.push("not 4 choices " + q.id);
  else if (new Set(q.c).size !== 4) errs.push("duplicate choice " + q.id);
  if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < 4)) errs.push("bad answer index " + q.id);
  if (!q.e || q.e.length < 10) errs.push("missing explanation " + q.id);
  per[q.m] = (per[q.m] || 0) + 1;
}
console.log("questions:", BANK.length, "| yours:", BANK.filter(q => q.id[0] === "y").length, "| new:", BANK.filter(q => q.id[0] === "n").length, "| missed-tagged:", BANK.filter(q => q.miss).length);
console.log("per module:", MODULES.map((n, i) => `${i + 1}:${per[i + 1] || 0}`).join(" "));
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
const html = fs.readFileSync(path.join(dir, "app.html"), "utf8").replace("/*DATA*/", () => data);
fs.writeFileSync(path.join(dir, "..", "index.html"), html);
console.log("wrote index.html", (html.length / 1024).toFixed(0) + " KB");
