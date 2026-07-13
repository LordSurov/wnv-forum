# Форум «Женщины нового времени» — лендинг

Одностраничный сайт федерального форума «Женщины нового времени» (25 июля 2026, Центральный офис Сбер, Москва). Редизайн с Тильды на кастомную вёрстку.

## Стек

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (конфиг в CSS: `src/app/globals.css`, блок `@theme`)
- **motion** (Framer Motion) — анимации
- **lucide-react** — иконки
- Статический экспорт (`output: "export"` в `next.config.ts`) → папка `out/`
- Шрифт **Golos Text** (next/font)

## Запуск

```bash
npm install
npm run dev        # dev-сервер (по умолчанию http://localhost:3000; в проекте использовался порт 3200)
```

Сборка статики:

```bash
npm run build      # результат в out/
```

## Деплой (Beget)

`npm run deploy` → скрипт [`deploy/deploy-ssh.sh`](deploy/deploy-ssh.sh): собирает `out/`, пакует и заливает по SSH (tar + scp) на Beget. Хост/путь заданы вверху скрипта:

```
SSH_USER="lordurem"
SSH_HOST="lordurem.beget.tech"
SITE_DIR="/home/l/lordurem/lordurem.beget.tech"   # в нём public_html
```

Пароль SSH спрашивается интерактивно, в файлах не хранится.

## Обработка изображений через fal.ai

Скрипты в `scripts/` используют fal.ai. **Нужен ключ**, которого НЕТ в репозитории (файл `.env.fal` в `.gitignore`). Создай его локально:

```bash
echo "FAL_KEY=твой_ключ_с_fal.ai" > .env.fal
```

Скрипты:
- `scripts/fal-birefnet.mjs` — удаление фона (BiRefNet, лучшее качество краёв)
- `scripts/fal-rmbg.mjs` — удаление фона (BRIA)
- `scripts/fal-erase.mjs` — стирание объектов по маске (BRIA eraser)
- `scripts/fal-expand.mjs` — расширение/дорисовка кадра (BRIA expand)
- `scripts/fal-segment.mjs` — сегментация по тексту (EVF-SAM)
- `scripts/fal-generate.mjs` — генерация изображения (FLUX Pro Ultra)

**Как собрано главное фото hero:** из фото на светло-сером фоне убран фон — объединение альфы BiRefNet (чистые женщины) и flood-fill серого неба (сохраняет здание Сбера и флаг). Результат — `public/hero-main.png` (прозрачный фон).

## Скриншоты для проверки

`node scripts/shot.mjs` — снимает hero и секции через Playwright (нужен `npx playwright install chromium`). Форсирует видимость scroll-анимаций.

## Структура

- `src/app/` — layout, страница, глобальные стили/токены (`globals.css`)
- `src/components/` — секции: `hero`, `stats`, `about`, `directions`, `program`, `speakers`, `partners`, `participants`, `cta`, `site-header`, `site-footer`, `countdown`, `russia-dot-map` (анимированная карта РФ на canvas)
- `src/lib/forum.ts` — **все данные** (даты, показатели, направления, программа, контакты)
- `docs/content.md` — исходные тексты (источник правды)
- `public/` — изображения, логотипы, `russia.svg` (контур для карты)
- `Photos/` — исходные ассеты (оригиналы фото, логотип-PDF)

## Дизайн

Светлый триколор: сквозной светло-голубой градиент (body), синий `#2a5fd0` — основной, красный `#e01634` — акцент. Токены — в `globals.css` (`@theme`).

## Что осталось доделать

- **Фото спикеров и оргкомитета** (реальные) — сейчас плейсхолдеры (`speakers.tsx`); данные завести в `src/lib/forum.ts`.
- **Логотипы партнёров** (Сбер, ВЭБ.РФ, Росатом, Опора России, Деловая Россия и др.) — сейчас текстовые карточки (`partners.tsx`).
- **Ссылка на регистрацию** — сейчас заглушка `#registration` (`FORUM.registrationUrl` в `forum.ts`), подставить внешний сервис.
- **Мобильная версия hero** — на узких экранах фото скрыто (`lg:block`), доработать.
- **Форма/аналитика/SEO** — meta уже есть в `layout.tsx`; проверить cookie-баннер и согласие 152-ФЗ.
- Неиспользуемые ассеты в `public/` (старые варианты hero) можно почистить.
