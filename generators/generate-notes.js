#!/usr/bin/env node
// Renders notebook-style study notes (1080x1920) from social-content/notes-data.js:
// handwritten reel batches (+ queue entries) and dated one-pagers.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { reels, onepagers } = require("../social-content/notes-data");

const ROOT = path.resolve(__dirname, "..");
const HW = path.join(ROOT, "social-content", "handwritten");
const OP = path.join(ROOT, "content", "handwritten-onepager");
const LOGO = "data:image/png;base64," + fs.readFileSync(path.join(ROOT, "public", "logo.png")).toString("base64");

const COLORS = [["#d97706", "#fff7d6"], ["#15803d", "#e3f8e6"], ["#db2777", "#fde7f1"],
                ["#ea580c", "#ffeddc"], ["#2563eb", "#e2edff"], ["#7c3aed", "#efe8ff"]];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// boxes: "Heading | line | line"
function html({ title, sub, boxes, tip, badge }) {
  const cards = boxes.map((b, i) => {
    const [head, ...lines] = b.split("|").map(s => esc(s.trim()));
    const [c, bg] = COLORS[i % COLORS.length];
    return `<div class="card" style="border-color:${c};background:${bg}">
      <h2 style="color:${c}"><i style="border-color:${c}">${i + 1}</i>${head}</h2>
      ${lines.map(l => `<p>${l}</p>`).join("")}</div>`;
  }).join("");
  const rings = Array.from({ length: 19 }, (_, i) => `<b style="top:${30 + i * 49}px"></b>`).join("");
  return `<!DOCTYPE html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:540px;height:960px;overflow:hidden;font-family:Kalam,cursive;color:#14215a;
  background:#fffdf4 repeating-linear-gradient(transparent 0 31px,#dbe6f5 31px 32px)}
b{position:absolute;left:8px;width:22px;height:22px;border-radius:50%;background:#2b2b2b}
.page{position:absolute;left:40px;right:14px;top:14px;bottom:14px;display:flex;flex-direction:column;gap:9px}
header{display:flex;justify-content:center;align-items:center;gap:8px;font-size:22px;font-weight:700}
header img{height:28px}
.badge{position:absolute;right:0;top:2px;border:2px solid #2563eb;border-radius:8px;padding:0 8px;font-size:16px;background:#fff}
h1{text-align:center;color:#b91c1c;font-size:36px;line-height:1.2}
.sub{text-align:center;font-size:19px;border-bottom:3px solid #db2777;margin:0 30px}
main{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly;gap:8px;font-size:var(--fs)}
.card{border:2px solid;border-radius:12px;padding:.3em .7em .45em}
h2{font-size:1.12em;display:flex;align-items:center;gap:.45em}
h2 i{font-style:normal;border:2px solid;border-radius:50%;width:1.5em;height:1.5em;display:inline-flex;align-items:center;justify-content:center;background:#fff;flex:none;font-size:.85em}
p{line-height:1.45}
.tip{background:#fef08a;border:2px dashed #ca8a04;border-radius:12px;padding:6px 12px;font-size:18px;line-height:1.4;font-weight:700}
footer{text-align:center;color:#b91c1c;font-size:18px;font-weight:700}
</style>
<body>${rings}<div class="page">
<header><img src="${LOGO}">OlympiadReady</header>${badge ? `<span class="badge">${badge}</span>` : ""}
<h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div>
<main>${cards}</main>
<div class="tip">💡 ${esc(tip)}</div>
<footer>→ Practise free at olympiadready.com ←</footer>
</div></body>`;
}

async function shot(page, spec, file) {
  await page.setContent(html(spec), { waitUntil: "networkidle" });
  const fits = await page.evaluate(async () => {
    await document.fonts.ready;
    const m = document.querySelector("main");
    const need = () => [...m.children].reduce((h, c) => h + c.offsetHeight, 8 * (m.children.length - 1));
    let fs = 27;
    for (; fs >= 13; fs -= 0.5) { m.style.setProperty("--fs", fs + "px"); if (need() <= m.clientHeight) return fs; }
    return 0;
  });
  if (!fits) throw new Error(`content overflows: ${file}`);
  await page.screenshot({ path: file });
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  const queueFile = path.join(HW, "queue.json");
  const queue = JSON.parse(fs.readFileSync(queueFile, "utf8"));

  for (const r of reels) {
    const dir = path.join(HW, "batches", r.folder);
    fs.mkdirSync(dir, { recursive: true });
    const slides = [];
    for (let i = 0; i < r.slides.length; i++) {
      const [sub, boxes, tip] = r.slides[i];
      const name = `slide-${i + 1}.png`;
      await shot(page, { title: r.topic, sub, boxes, tip, badge: `${i + 1}/${r.slides.length}` }, path.join(dir, name));
      slides.push(name);
    }
    const meta = { topic: r.topic, caption: `${r.hook}\n\nSave & share with your class 👇\n\nPractise free at 👉 olympiadready.com`,
                   subject: r.subject, slides, hashtags: r.hashtags, grade: r.grade };
    fs.writeFileSync(path.join(dir, "meta.json"), JSON.stringify(meta, null, 2));
    if (!queue.batches.some(b => b.folder === r.folder))
      queue.batches.push({ folder: r.folder, scheduled: r.date, posted: false });
    console.log("reel", r.date, r.folder);
  }
  fs.writeFileSync(queueFile, JSON.stringify(queue, null, 2));

  for (const o of onepagers) {
    await shot(page, o, path.join(OP, `${o.date}.png`));
    fs.writeFileSync(path.join(OP, `${o.date}.json`), JSON.stringify(
      { topic: o.title, subject: o.subject, grade: o.grade, caption_hook: o.hook }, null, 2));
    console.log("onepager", o.date, o.title);
  }
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
