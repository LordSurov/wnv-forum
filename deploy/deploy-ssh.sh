#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
#  Деплой сайта форума «Женщины нового времени» на Beget по SSH.
#  Запускать ЛОКАЛЬНО из корня проекта:  bash deploy/deploy-ssh.sh
#
#  Не требует rsync — использует tar + scp + ssh (есть в Windows 10/11,
#  macOS, Linux). Пароль SSH спрашивается интерактивно и в файле не хранится.
#  Сайт статический (Next.js output: export) — заливается только собранная
#  папка out/. Никаких серверных секретов на хостинге не создаётся.
#
#  Флаги:
#    --no-build   залить уже собранный out/ без пересборки
# ─────────────────────────────────────────────────────────────
set -euo pipefail

SSH_USER="lordurem"
SSH_HOST="lordurem.beget.tech"
SITE_DIR="/home/l/lordurem/lordurem.beget.tech"   # корень домена (в нём public_html)

DO_BUILD=1
for arg in "$@"; do
  case "$arg" in
    --no-build) DO_BUILD=0 ;;
    *) echo "Неизвестный флаг: $arg" >&2; exit 1 ;;
  esac
done

PROJ="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJ"

# ── Сборка статики ────────────────────────────────────────────
if [ "$DO_BUILD" -eq 1 ]; then
  echo "→ Собираю статику (next build)…"
  npm run build
else
  echo "→ Пропуск сборки (--no-build)"
fi
[ -f out/index.html ] || { echo "✗ out/index.html не создан — сборка не удалась или output:'export' выключен"; exit 1; }

# ── .htaccess: сжатие + кэш хешированных ассетов + 404 ───────
echo "→ Генерирую out/.htaccess…"
cat > out/.htaccess <<'HTACCESS'
# Автогенерируется deploy/deploy-ssh.sh — правки вносить в скрипт, не здесь.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript \
    application/javascript application/json image/svg+xml application/xml
</IfModule>

<IfModule mod_headers.c>
  # Хешированные ассеты Next (/_next/static/**) неизменяемы — кэш на год.
  <FilesMatch "\.(js|css|woff2?|ttf|otf|eot|jpg|jpeg|png|gif|webp|avif|svg|ico)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  # HTML — без кэша, чтобы обновления подхватывались сразу.
  <FilesMatch "\.html$">
    Header set Cache-Control "no-cache, must-revalidate"
  </FilesMatch>
</IfModule>
HTACCESS

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "→ Упаковываю out/ в архив…"
tar -C "$PROJ/out" -czf "$tmp/public_html.tgz" .

echo "→ Копирую на сервер (${SSH_USER}@${SSH_HOST})… (может спросить пароль)"
scp "$tmp/public_html.tgz" "${SSH_USER}@${SSH_HOST}:/tmp/"

echo "→ Разворачиваю на сервере… (может спросить пароль ещё раз)"
ssh "${SSH_USER}@${SSH_HOST}" "SITE_DIR='${SITE_DIR}' bash -s" <<'REMOTE'
set -e
mkdir -p "$SITE_DIR/public_html"

# Чистим прошлую сборку, чтобы не копились устаревшие _next-чанки.
# Ограничено строго каталогом public_html.
find "$SITE_DIR/public_html" -mindepth 1 -delete 2>/dev/null || true

tar -C "$SITE_DIR/public_html" -xzf /tmp/public_html.tgz

# Права: каталоги 755, файлы 644 (чтобы веб-сервер читал).
find "$SITE_DIR/public_html" -type d -exec chmod 755 {} \;
find "$SITE_DIR/public_html" -type f -exec chmod 644 {} \;

rm -f /tmp/public_html.tgz

echo "── public_html:"; ls -la "$SITE_DIR/public_html" | head -20
REMOTE

echo
echo "✓ Файлы залиты → https://${SSH_HOST}/"
