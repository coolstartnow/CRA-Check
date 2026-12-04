// Baut ~/cra/index.html aus template.html + lang/*.js und prüft alle Sprachen gegen de.
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = __dirname;
const LANGS = ["bg","cs","da","de","el","en","es","et","fi","fr","ga","hr","hu","it","lt","lv","mt","nl","pl","pt","ro","sk","sl","sv"];
const I18N = {}; let src = "", errors = 0;
for (const l of LANGS) {
  const f = path.join(dir, "lang", l + ".js");
  if (!fs.existsSync(f)) { console.log("FEHLT:", l); continue; }
  const code = fs.readFileSync(f, "utf8");
  try { vm.runInNewContext(code, { I18N }); } catch (e) { console.log("SYNTAX", l, e.message); errors++; continue; }
  src += code.trim() + "\n";
}
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(",");
const tags = s => (s.match(/<\/?(b|p|h3|ul|li)\b/g) || []).length;
function cmp(a, b, p, l) {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) { console.log(`${l}: Typ ${p}`); errors++; return; }
  if (Array.isArray(a)) { if (a.length !== b.length) { console.log(`${l}: Länge ${p} ${b.length}≠${a.length}`); errors++; } a.forEach((x,i)=>b[i]!==undefined&&cmp(x,b[i],p+"["+i+"]",l)); return; }
  if (typeof a === "object") { for (const k of Object.keys(a)) { if (!(k in b)) { console.log(`${l}: fehlt ${p}.${k}`); errors++; } else cmp(a[k], b[k], p+"."+k, l); } for (const k of Object.keys(b)) if (!(k in a)) { console.log(`${l}: zuviel ${p}.${k}`); errors++; } return; }
  if (typeof a === "string") {
    if (ph(a) !== ph(b)) { console.log(`${l}: Platzhalter ${p}: ${ph(b)}`); errors++; }
    if (tags(a) !== tags(b)) { console.log(`${l}: HTML-Tags ${p}: ${tags(b)}≠${tags(a)}`); errors++; }
    if (a !== "" && b === "") { console.log(`${l}: leer ${p}`); errors++; }
  }
}
for (const l of Object.keys(I18N)) if (l !== "de") { const {name:_a, ...d} = I18N.de; const {name:_b, ...o} = I18N[l]; cmp(d, o, l, l); }
console.log("Sprachen:", Object.keys(I18N).length, "Fehler:", errors);
if (errors && !process.argv.includes("--force")) process.exit(1);
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
let html = fs.readFileSync(path.join(dir, "template.html"), "utf8");
const lic = fs.readFileSync("/usr/share/licenses/spdx/AGPL-3.0-or-later.txt", "utf8");
if (html.split("__AGPL_TEXT__").length !== 2 || html.split("__I18N__").length !== 2 || html.split("__FONT_CSS__").length !== 2) throw new Error("Platzhalter");
const font = (w, file) => `@font-face{font-family:"CRA Noto Sans";font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(dir, "fonts", file)).toString("base64")}) format("woff2")}`;
html = html.replace("__FONT_CSS__", () => font("100 500", "NotoSans-Regular.woff2") + "\n" + font("600 900", "NotoSans-Bold.woff2"));
html = html.replace("__AGPL_TEXT__", () => esc(lic).trimEnd()).replace("__I18N__", () => src.replace(/<\/script/gi, "<\\/script"));
const out = process.env.OUT || path.join(process.env.HOME, "cra", "index.html");
fs.writeFileSync(out, html);
console.log("geschrieben:", out, html.length, "Bytes");
