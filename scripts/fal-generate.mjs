// Генерация изображения через fal.ai (FLUX Pro Ultra).
// Использование: node scripts/fal-generate.mjs <outPrefix> <count> "<prompt>"
// Сохраняет <outPrefix>_1.jpg ... Ключ из .env.fal.

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const [outPrefix, countStr, prompt] = process.argv.slice(2);
const count = Number(countStr) || 1;
if (!outPrefix || !prompt) {
  console.error('Usage: node scripts/fal-generate.mjs <outPrefix> <count> "<prompt>"');
  process.exit(1);
}

fal.config({ credentials: loadKey() });

console.log(`→ Генерирую ${count} изобр. (fal-ai/flux-pro/v1.1-ultra)…`);
const result = await fal.subscribe("fal-ai/flux-pro/v1.1-ultra", {
  input: {
    prompt,
    aspect_ratio: "16:9",
    num_images: count,
    output_format: "jpeg",
    enable_safety_checker: false,
  },
  logs: true,
  onQueueUpdate: (u) => {
    if (u.status === "IN_PROGRESS") process.stdout.write(".");
  },
});

const images = result?.data?.images || [];
if (!images.length) {
  console.error("\nОтвет:", JSON.stringify(result?.data)?.slice(0, 400));
  process.exit(1);
}
console.log(`\n→ Скачиваю ${images.length}…`);
let i = 0;
for (const img of images) {
  i += 1;
  const buf = Buffer.from(await (await fetch(img.url)).arrayBuffer());
  const p = `${outPrefix}_${i}.jpg`;
  writeFileSync(p, buf);
  console.log(`  ✓ ${p} (${buf.length} байт)`);
}
