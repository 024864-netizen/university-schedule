# University Schedule

## Опис проєкту

University Schedule — вебзастосунок для перегляду та керування навчальними дисциплінами університету.

Застосунок дозволяє переглядати список дисциплін, шукати записи, переглядати детальну інформацію та додавати нові записи після авторизації.

## Технології

- React
- TypeScript
- Vite
- Node.js
- Express
- MySQL
- TiDB Cloud
- JWT
- bcrypt
- CSS
- Git та GitHub

## Безпека

- Авторизація користувачів за допомогою JWT.
- Хешування паролів за допомогою bcrypt.
- Захист маршрутів зміни даних.
- Перевірка та валідація вхідних даних.
- Параметризовані SQL-запити.
- Налаштування CORS.
- Зберігання секретів у змінних середовища.

## Функціональність

- Перегляд навчальних дисциплін.
- Пошук записів.
- Перегляд детальної інформації.
- Реєстрація та авторизація користувачів через API.
- Додавання дисциплін після входу.
- Світла та темна теми.
- Адаптивний інтерфейс.

## Локальний запуск

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
npm run dev
```

Для роботи backend потрібно створити файл `.env` у папці `server` та налаштувати змінні:

```env
DB_HOST=
DB_PORT=
DB_USER=
DB_PASSWORD=
DB_NAME=
JWT_SECRET=
```

Секретні значення не можна публікувати у GitHub.

## Розгортання

Frontend: https://024864-netizen.github.io/university-schedule/

Backend: https://university-schedule-us8g.onrender.com

API дисциплін: https://university-schedule-us8g.onrender.com/api/v1/disciplines

База даних: TiDB Cloud.

## Репозиторій

https://github.com/024864-netizen/university-schedule

## Оптимізація

Перевірка продуктивності виконувалася за допомогою Lighthouse.

Після оптимізації:
- LCP покращився з 1,42 с до 1,12 с.
- CLS покращився з 0,32 до 0.

## Висновок

Проєкт містить frontend та backend частини, підключену базу даних, систему авторизації та захист API. Застосунок розгорнуто на GitHub Pages і Render.
Звіт Lighthouse збережено у файлі lighthouse-mobile.html у папці docs/lab10.