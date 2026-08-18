# FORMA — мебельный квиз / Telegram Mini App

Мобильный пошаговый сайт для фильтрации лидов мебельщика. Работает в браузере и как **Telegram Mini App**. После подбора вариантов заявка уходит в Telegram-канал.

## Что внутри

1. Тип мебели (стол, стул, диван, кровать, кресло, шкаф, кухня, стеллаж)
2. Бюджет
3. Материал
4. «ИИ»-подбор из портфолио + референс-фото
5. Контакты → отправка заявки в канал через Bot API

Дизайн: mobile-first, 360° tilt-карточки, 3D-переходы между шагами.

## Быстрый старт

```bash
npm install
cp .env.example .env
# заполните TELEGRAM_BOT_TOKEN и TELEGRAM_CHANNEL_ID
npm run dev
```

Откроется:
- фронт: http://localhost:5173
- API: http://localhost:3001

## Настройка Telegram

1. Создайте бота в [@BotFather](https://t.me/BotFather) → получите токен.
2. Создайте канал, добавьте бота **админом** с правом публиковать сообщения.
3. Узнайте `chat_id` канала (например через [@userinfobot](https://t.me/userinfobot) / пересылку поста боту, который печатает id). Обычно это `-100…`.
4. Пропишите в `.env`:

```env
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHANNEL_ID=-100...
```

### Mini App в боте

1. Задеплойте сайт на HTTPS (Vercel / Cloudflare / VPS).
2. В BotFather: `/newapp` → укажите HTTPS URL.
3. Для локальной отладки используйте [ngrok](https://ngrok.com/) / cloudflared и подставьте URL в Mini App.

## Скрипты

| Команда | Описание |
|--------|----------|
| `npm run dev` | Vite + API одновременно |
| `npm run build` | Сборка фронта |
| `npm run start` | API (+ раздача `dist` в production) |
| `npm run preview` | Превью Vite-сборки |

## Структура

```
src/           — React UI и квиз
server/        — Express API → Telegram sendMessage
public/        — статика
.env.example   — переменные окружения
```

## Портфолио

Сейчас референсы берутся с Unsplash. Замените картинки и карточки в `src/data/quiz.ts` на свои работы.
