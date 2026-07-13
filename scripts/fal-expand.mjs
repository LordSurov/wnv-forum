// Расширение (outpaint) изображения через fal.ai (BRIA expand).
// Использование: node scripts/fal-expand.mjs <image> <output> <canvasW> <canvasH> <origX> <origY> <origW> <origH>
// Ключ из .env.fal.

import { readFileSync, writeFileSync } from "node:fs";
import { fal } from "@fal-ai/client";

function loadKey() {
  const env = readFileSync(new URL("../.env.fal", import.meta.url), "utf8");
  const m = env.match(/^\s*FAL_KEY\s*=\s*(.+?)\s*$/m);
  if (!m || !m[1]) throw new Error("FAL_KEY не найден в .env.fal");
  return m[1].trim();
}

const a = process.argv.slice(2);
const [image, output] = a;
const [cw, ch, ox, oy, ow, oh] = a.slice(2).map(Number);
if (!image || !output || a.length < 8) {
  console.error(
    "Usage: node scripts/fal-expand.mjs <image> <out> <cw> <ch> <ox> <oy> <ow> <oh>",
  );
  process.exit(1);
}

fal.config({ credentials: loadKey() });

console.log("→ Загружаю изображение…");
const imageUrl = await fal.storage.upload(
  new Blob([readFileSync(image)], { type: "image/jpeg" }),
);

console.log("→ Расширяю (fal-ai/bria/expand)…");
const result = await fal.subscribe("fal-ai/bria/expand", {
  input: {
    image_url: imageUrl,
    canvas_size: [cw, ch],
    original_image_size: [ow, oh],
    original_image_location: [ox, oy],
    prompt:
      "clear bright sky, modern glass office building, outdoor daytime, seamless continuation",
  },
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

console.log("\n→ Скачиваю…");
const buf = Buffer.from(await (await fetch(outUrl)).arrayBuffer());
writeFileSync(output, buf);
console.log(`✓ Готово: ${output} (${buf.length} байт)`);
