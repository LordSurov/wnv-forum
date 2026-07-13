// Удаление фона через fal.ai BiRefNet (высокое качество краёв).
// Использование: node scripts/fal-birefnet.mjs <image> <output.png> [model]
// Ключ из .env.fal.

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const [image, output, model] = process.argv.slice(2);
if (!image || !output) {
  console.error("Usage: node scripts/fal-birefnet.mjs <image> <output.png> [model]");
  process.exit(1);
}

fal.config({ credentials: loadKey() });

console.log("→ Загружаю…");
const imageUrl = await fal.storage.upload(
  new Blob([readFileSync(image)], { type: "image/jpeg" }),
);

const input = { image_url: imageUrl };
if (model) input.model = model;

console.log(`→ BiRefNet v2 (model=${model || "default"})…`);
const result = await fal.subscribe("fal-ai/birefnet/v2", {
  input,
  logs: true,
  onQueueUpdate: (u) => {
    if (u.status === "IN_PROGRESS") process.stdout.write(".");
  },
});

const outUrl = result?.data?.image?.url;
if (!outUrl) {
  console.error("\nОтвет:", JSON.stringify(result?.data)?.slice(0, 400));
  process.exit(1);
}
const buf = Buffer.from(await (await fetch(outUrl)).arrayBuffer());
writeFileSync(output, buf);
console.log(`✓ Готово: ${output} (${buf.length} байт)`);
