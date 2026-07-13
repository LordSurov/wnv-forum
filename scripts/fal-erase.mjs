// Удаление объектов с изображения через fal.ai (BRIA eraser).
// Использование: node scripts/fal-erase.mjs <image> <mask> <output>
// Маска: белое = удалить, чёрное = оставить.
// Ключ читается из .env.fal (FAL_KEY=...).

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const [image, mask, output] = process.argv.slice(2);
if (!image || !mask || !output) {
  console.error("Usage: node scripts/fal-erase.mjs <image> <mask> <output>");
  process.exit(1);
}

fal.config({ credentials: loadKey() });

const toBlob = (path, type) => new Blob([readFileSync(path)], { type });

console.log("→ Загружаю изображение и маску в fal storage…");
const [imageUrl, maskUrl] = await Promise.all([
  fal.storage.upload(toBlob(image, "image/jpeg")),
  fal.storage.upload(toBlob(mask, "image/png")),
]);

console.log("→ Запускаю fal-ai/bria/eraser…");
const result = await fal.subscribe("fal-ai/bria/eraser", {
  input: { image_url: imageUrl, mask_url: maskUrl },
  logs: true,
  onQueueUpdate: (u) => {
    if (u.status === "IN_PROGRESS") process.stdout.write(".");
  },
});

const outUrl = result?.data?.image?.url;
if (!outUrl) {
  console.error("\nНеожиданный ответ:", JSON.stringify(result?.data));
  process.exit(1);
}

console.log("\n→ Скачиваю результат…");
const buf = Buffer.from(await (await fetch(outUrl)).arrayBuffer());
writeFileSync(output, buf);
console.log(`✓ Готово: ${output} (${buf.length} байт)`);
