# Барбершоп/студія детейлінгу: лендінг

Файли: `index.html`, `style.css`, `script.js`. Без збірки та платних сервісів.

## Як редагувати
Усі дані студії лежать в об'єкті `STUDIO` на початку `script.js`: назва, адреса, графік,
телефон, нік Telegram та Instagram, категорії, послуги, ціни, час і фото галереї.
Власні фото кладіть у папку `img` і вказуйте `src: 'img/photo1.jpg'`.

## Перед запуском
1. Замініть демо-дані й поставте `demo: false`.
2. Приберіть `<meta name="robots" content="noindex">` в `index.html`.

## Публікація (Cloudflare Pages)
Завантажте папку або ZIP: Workers & Pages → Create → Pages → Upload assets.
Якщо додаєте свої фото з іншого сайту, дозвольте його в `img-src` у файлі `_headers`.
