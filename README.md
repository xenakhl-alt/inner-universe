# Ксения Хлыстова — Вселенная внутри

Многоязычный сайт психолога Ксении Хлыстовой. Главная страница — одна спиральная камера вокруг стеклянной фигуры. Камера считается в `lib/cameraPath.ts`. Скролл вниз опускает камеру по той же спирали, скролл вверх возвращает её.

Подтверждённые факты живут только в `content/profile.ts`. Пустое поле на сайте остаётся заметным пробелом.

## Запуск

```powershell
npm install
npm run dev
```

Сайт откроется на `http://localhost:3000` и перенаправит на `/ru/`.

Проверка траектории камеры:

```powershell
npm run check:camera
```

Сборка статического сайта:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/inner-universe"
$env:NEXT_PUBLIC_SITE_URL = "https://xenakhl-alt.github.io/inner-universe"
npm run build
```

Готовые файлы лежат в `out/`.

## Настройка

| Переменная | Зачем |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Префикс GitHub Pages, `/inner-universe`. Локально оставьте пустым. |
| `NEXT_PUBLIC_SITE_URL` | Полный адрес сайта для канонических ссылок, Open Graph и sitemap. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Адрес, который принимает JSON `{ name, contact, message }`. Пока переменная пустая, формы проверяют поля и сообщают, что отправка не подключена. Успех без ответа сервера не показывается. |

Языки: `/ru/`, `/en/`, `/uz/`. Выбор сохраняется в `localStorage` (`iu-lang`).

## Деплой

Репозиторий публичный. GitHub Actions (`.github/workflows/pages.yml`) собирает сайт и выкладывает GitHub Pages.

В настройках репозитория Pages должен быть источник **GitHub Actions**.

Чтобы подключить форму, добавьте repository variable `NEXT_PUBLIC_FORM_ENDPOINT` и перезапустите workflow.

## Что заполняет психолог

Список пустых полей — в `BRIEF.md`. Биография, цены, отзывы, образование и контакты не выдуманы.

На странице «Обо мне» есть декоративный цветок из раздела 8 технического задания. Его нет в меню, подвале и sitemap.
