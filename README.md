# Keepsake

Лабораторна робота №9. Адаптивний сайт на Vite, Pug та SCSS.

## Запуск

- `npm install` — встановлення залежностей.
- `npm run dev` — локальний сервер.
- `npm run build` — збірка сайту.
- `npm run preview` — перегляд збірки.
- `npm run images` — оптимізація зображень.
- `npm run format` — форматування.
- `npm run lint` — перевірка коду.

## Структура

- `src/pages` — сторінки.
- `src/layouts` — шаблони.
- `src/components` — компоненти.
- `src/mixins` — міксини Pug.
- `src/data` — дані.
- `src/styles` — модулі SCSS.
- `public/assets` — оптимізовані зображення.

## Технології

- Vite — збірка проєкту.
- Pug — генерація HTML.
- SCSS — модульні стилі.
- PostCSS та Autoprefixer — сумісність CSS.
- Sharp — оптимізація зображень.
- Prettier та Stylelint — якість коду.
- Husky та lint-staged — перевірка перед комітом.

## Адаптивність

Mobile-first, брейкпоінти 768 та 1280 px.

Browserslist: дві останні версії Chrome, Firefox, Edge, Safari та iOS Safari.

## Оптимізація ресурсів

| Ресурс                | Розмір, байт |
| --------------------- | -----------: |
| CSS до мініфікації    |        16765 |
| CSS після мініфікації |        13762 |
| Вихідні зображення    |       522179 |
| WebP 800              |       112472 |
| AVIF 800              |        74130 |
