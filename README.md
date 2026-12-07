# Ivan Ignatiev — portfolio

Статический сайт-портфолио на чистых HTML, CSS и JavaScript, без сборки и зависимостей.
Публикуется через GitHub Pages: https://jeysonshell.github.io

## Структура

- `index.html` — русская версия: разметка и тексты
- `en/index.html`, `en/lite.js` — короткая английская версия (ключевые разделы)
- `styles.css` — оформление, адаптив, режим `prefers-reduced-motion`, подключение шрифтов
- `script.js` — скролл-анимации, закреплённые сцены, горизонтальная лента проектов (на телефоне — вертикальный список), фон-сеть, лайтбокс
- `fonts/` — шрифты Unbounded, Golos Text, JetBrains Mono (self-hosted, лицензия OFL)
- `images/` — фото, скриншоты проектов (WebP), иконки навыков, `og-cover.jpg` (1200×630)
- `Ivan_Ignatiev_Fullstack_CV.pdf` — резюме для кнопок «Скачать резюме»
- `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` — иконки
- `robots.txt`, `sitemap.xml` — для поисковиков

## Локальный просмотр

```bash
python3 -m http.server 8080
```

Затем открыть http://localhost:8080 (русская версия) и http://localhost:8080/en/ (английская).

## Как править

- Тексты и ссылки — `index.html` (русский) и `en/index.html` (английский). Тексты в двух файлах правятся вручную.
- Карточка проекта — блок `.case`: «Задача / Решение / Результат», затем стек (`.card__stack`) и ссылки (`.card__links`). Метрики добавляем только реальные; места, где их не хватает, помечены `TODO(Ivan)`.
- Скриншоты проектов лежат в `images/<проект>/`; каждый снимок — ссылка с `data-gallery` и `data-index`, лайтбокс подхватывает их сам.
- Карточка с атрибутом `hidden` не показывается и не считается в счётчике (сейчас так скрыт журнал, пока не подтверждено авторство).
- Шаги сцены «Шоу Столицы» — блоки `.step` в секции `#experience`; их число задаёт `data-steps`.
- Иконки Three.js, Flask, Ollama, CrewAI в `images/skills/` — из [simple-icons](https://github.com/simple-icons/simple-icons) (CC0).
