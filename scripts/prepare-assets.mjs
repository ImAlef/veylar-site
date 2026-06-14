// Copies Reference card art + game screenshots into public/, builds webp thumbnails,
// and writes a manifest. Thumbnails are used in grids/backgrounds; full PNGs only on click.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const REF = path.join(ROOT, "Reference");
const PUB = path.resolve(import.meta.dirname, "..", "public");
const OUT_CARDS = path.join(PUB, "cards");
const OUT_GAME = path.join(PUB, "game");

const FACTIONS = {
  "فکشن اتش": { key: "fire", name: "آتش", en: "Fire", glow: "#ff5a3c", accent: "#ff8a4c" },
  "فکشن خون": { key: "blood", name: "خون", en: "Blood", glow: "#e11d48", accent: "#fb1d5a" },
  "فکشن روح": { key: "spirit", name: "روح", en: "Spirit", glow: "#38e1ff", accent: "#7ef0ff" },
  "فکشن سایه": { key: "shadow", name: "سایه", en: "Shadow", glow: "#7c3aed", accent: "#a06bff" },
  "فکشن فساد": { key: "corruption", name: "فساد", en: "Corruption", glow: "#22c55e", accent: "#4ade80" },
  "فکشن مرگ": { key: "death", name: "مرگ", en: "Death", glow: "#9ca3af", accent: "#cbd5e1" },
};

const rmrf = (p) => fs.rmSync(p, { recursive: true, force: true });
const ensure = (p) => fs.mkdirSync(p, { recursive: true });

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else if (/\.png$/i.test(e.name)) out.push(full);
  }
  return out;
}

rmrf(OUT_CARDS); rmrf(OUT_GAME);
ensure(OUT_CARDS); ensure(OUT_GAME);

const manifest = { factions: [], cards: [], backs: [], game: [] };
const jobs = [];
let idCounter = 0;

for (const [folder, meta] of Object.entries(FACTIONS)) {
  const dir = path.join(REF, "Cards", folder);
  if (!fs.existsSync(dir)) continue;
  const factionDir = path.join(OUT_CARDS, meta.key);
  ensure(path.join(factionDir, "thumb"));
  const files = walk(dir);
  const images = [];
  for (const f of files) {
    idCounter++;
    const base = `${meta.key}-${idCounter}`;
    fs.copyFileSync(f, path.join(factionDir, `${base}.png`));
    const thumbRel = `cards/${meta.key}/thumb/${base}.webp`;
    jobs.push(
      sharp(f).resize({ width: 420 }).webp({ quality: 78 }).toFile(path.join(PUB, thumbRel))
    );
    images.push({ full: `cards/${meta.key}/${base}.png`, thumb: thumbRel });
  }
  manifest.factions.push({ ...meta, count: images.length });
  manifest.cards.push({ key: meta.key, images });
}

// card backs (full only)
const backDir = path.join(REF, "Cards", "Back");
if (fs.existsSync(backDir)) {
  ensure(path.join(OUT_CARDS, "back"));
  let i = 0;
  for (const f of walk(backDir)) {
    i++;
    fs.copyFileSync(f, path.join(OUT_CARDS, "back", `back-${i}.png`));
    manifest.backs.push(`cards/back/back-${i}.png`);
  }
}

// game screenshots: optimized webp + keep png
const gameDir = path.join(REF, "game-image");
if (fs.existsSync(gameDir)) {
  let i = 0;
  for (const f of walk(gameDir)) {
    i++;
    const rel = `game/game-${i}.webp`;
    jobs.push(sharp(f).resize({ width: 1280 }).webp({ quality: 82 }).toFile(path.join(PUB, rel)));
    manifest.game.push(rel);
  }
}

await Promise.all(jobs);

ensure(path.join(PUB, "data"));
fs.writeFileSync(path.join(PUB, "data", "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(
  "Cards:", manifest.cards.reduce((a, c) => a + c.images.length, 0),
  "| Backs:", manifest.backs.length, "| Game:", manifest.game.length,
  "| thumbs+game webp:", jobs.length
);
