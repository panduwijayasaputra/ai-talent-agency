// One-time helper: downloads free Unsplash photos as PLACEHOLDER talent
// portraits (spec §14 — real portraits TBD). Re-run: node scripts/fetch-portraits.mjs
import { writeFile, mkdir } from "node:fs/promises";

const TALENTS = [
  { slug: "maya-andini", query: "asian woman coffee shop portrait" },
  { slug: "salsabila-rahma", query: "hijab woman portrait smile" },
  { slug: "rio-pratama", query: "asian young man casual portrait" },
  { slug: "dimas-ardhana", query: "asian businessman portrait" },
  { slug: "tara-maheswari", query: "asian woman athlete portrait" },
  { slug: "kirana-putri", query: "asian woman street fashion portrait" },
];

const used = new Set();
const credits = [];
await mkdir("public/talents", { recursive: true });

for (const t of TALENTS) {
  const res = await fetch(
    `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(t.query)}&per_page=30&orientation=portrait`
  );
  const json = await res.json();
  const pick = json.results.find(
    (r) =>
      r.urls?.raw?.startsWith("https://images.unsplash.com/") &&
      !used.has(r.id) &&
      r.height >= r.width
  );
  if (!pick) {
    console.error(`NO RESULT for ${t.slug} (${t.query})`);
    continue;
  }
  used.add(pick.id);
  const url = `${pick.urls.raw}&w=900&h=1200&fit=crop&crop=faces&q=80&fm=jpg`;
  const img = await fetch(url);
  const buf = Buffer.from(await img.arrayBuffer());
  await writeFile(`public/talents/${t.slug}.jpg`, buf);
  credits.push(
    `- ${t.slug}.jpg — "${pick.alt_description ?? "portrait"}" by ${pick.user?.name} (https://unsplash.com/photos/${pick.id}), Unsplash License`
  );
  console.log(`${t.slug}: ${pick.id} ${(buf.length / 1024).toFixed(0)}KB — ${pick.alt_description}`);
}

await writeFile(
  "public/talents/CREDITS.md",
  `# Placeholder portrait credits (Unsplash License — free to use)\n\nThese are TEMPORARY stock placeholders for AI persona portraits.\nReplace with real talent renders before launch.\n\n${credits.join("\n")}\n`
);
