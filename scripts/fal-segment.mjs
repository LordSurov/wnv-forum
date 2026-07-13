// Сегментация по тексту через fal.ai (EVF-SAM).
// Использование: node scripts/fal-segment.mjs <image> <output> "<prompt>"
// Возвращает маску/вырезку по текстовому описанию. Ключ из .env.fal.

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const [image, output, prompt] = process.argv.slice(2);
if (!image || !output || !prompt) {
  console.error('Usage: node scripts/fal-segment.mjs <image> <output> "<prompt>"');
  process.exit(1);
}

fal.config({ credentials: loadKey() });

console.log("→ Загружаю изображение…");
const imageUrl = await fal.storage.upload(
  new Blob([readFileSync(image)], { type: "image/jpeg" }),
);

console.log(`→ Сегментирую по запросу: "${prompt}" (fal-ai/evf-sam)…`);
const result = await fal.subscribe("fal-ai/evf-sam", {
  input: { image_url: imageUrl, prompt },
  logs: true,
  onQueueUpdate: (u) => {
    if (u.status === "IN_PROGRESS") process.stdout.write(".");
  },
});

console.log("\nRAW keys:", JSON.stringify(Object.keys(result?.data || {})));
const outUrl =
  result?.data?.image?.url ||
  result?.data?.mask?.url ||
  result?.data?.masks?.[0]?.url;
if (!outUrl) {
  console.error("Ответ:", JSON.stringify(result?.data)?.slice(0, 500));
  process.exit(1);
}

const buf = Buffer.from(await (await fetch(outUrl)).arrayBuffer());
writeFileSync(output, buf);
console.log(`✓ Готово: ${output} (${buf.length} байт)`);
