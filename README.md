# 🎮 Крестики-нолики с Telegram-бот интеграцией

Красивая игра "Крестики-нолики" с дизайном для женской аудитории 25-40 лет, интеграцией с Telegram-ботом и системой промокодов.

## ✨ Особенности

- 🎨 Современный и элегантный дизайн для женской аудитории
- 🤖 Игра против умного AI-противника
- 🎁 Генерация промокодов при победе
- 📱 Интеграция с Telegram-ботом для уведомлений
- 📱 Адаптивный дизайн для всех устройств

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm run install:all
```

### 2. Настройка Telegram-бота

#### Создание бота:

1. Откройте Telegram и найдите [@BotFather](https://t.me/BotFather)
2. Отправьте команду `/newbot`
3. Следуйте инструкциям и получите токен бота
4. Отправьте команду `/start` вашему боту
5. Получите ваш Chat ID:
   - Откройте в браузере: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
   - Найдите `"chat":{"id":` в ответе - это ваш Chat ID

#### Настройка переменных окружения:

Создайте файл `server/.env`:

```env
PORT=5000
TELEGRAM_BOT_TOKEN=ваш_токен_бота
TELEGRAM_CHAT_ID=ваш_chat_id
```

### 3. Запуск приложения

#### Режим разработки (одновременно клиент и сервер):

```bash
npm run dev
```

#### Или отдельно:

Клиент (порт 3000):
```bash
npm run dev:client
```

Сервер (порт 5000):
```bash
npm run dev:server
```

### 4. Открыть в браузере

Откройте [http://localhost:3000](http://localhost:3000)

## 📦 Структура проекта

```
game/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── GameBoard.jsx
│   │   │   └── GameResult.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/          # Node.js backend
│   ├── server.js
│   └── package.json
└── package.json
```

## 🌐 Деплой

### Вариант 1: Vercel (Frontend) + Railway/Render (Backend)

#### Frontend на Vercel:

1. Установите Vercel CLI: `npm i -g vercel`
2. Перейдите в папку `client`: `cd client`
3. Запустите: `vercel`
4. Добавьте переменную окружения: `VITE_API_URL=https://your-backend-url.com/api`

#### Backend на Railway:

1. Зарегистрируйтесь на [Railway](https://railway.app)
2. Создайте новый проект из GitHub репозитория
3. Укажите корневую папку как `server`
4. Добавьте переменные окружения в настройках проекта

### Вариант 2: Render (Full Stack)

1. Зарегистрируйтесь на [Render](https://render.com)
2. Создайте Web Service для backend (папка `server`)
3. Создайте Static Site для frontend (папка `client/dist` после сборки)
4. Настройте переменные окружения

### Вариант 3: Heroku

1. Установите Heroku CLI
2. Создайте два приложения: одно для frontend, одно для backend
3. Деплой через Git или CLI

## 🎯 Как играть

1. Кликните на любую ячейку, чтобы сделать ход (X)
2. Компьютер автоматически сделает свой ход (O)
3. При победе вы получите промокод на скидку
4. Промокод также будет отправлен в Telegram-бот
5. При проигрыше появится предложение сыграть ещё раз

## 🛠 Технологии

- **Frontend**: React, Vite, CSS3
- **Backend**: Node.js, Express
- **Интеграции**: Telegram Bot API
- **Шрифты**: Playfair Display, Inter

## 📝 Лицензия

MIT

---

Создано с ❤️ для тестового задания
