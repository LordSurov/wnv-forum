// Удаление фона изображения через fal.ai (BRIA background remove).
// Использование: node scripts/fal-rmbg.mjs <image> <output.png>
// Ключ читается из .env.fal (FAL_KEY=...).

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const [image, output] = process.argv.slice(2);
if (!image || !output) {
  console.error("Usage: node scripts/fal-rmbg.mjs <image> <output.png>");
  process.exit(1);
}

fal.config({ credentials: loadKey() });

console.log("→ Загружаю изображение…");
const imageUrl = await fal.storage.upload(
  new Blob([readFileSync(image)], { type: "image/jpeg" }),
);

console.log("→ Убираю фон (fal-ai/bria/background/remove)…");
const result = await fal.subscribe("fal-ai/bria/background/remove", {
  input: { image_url: imageUrl },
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
