# ⚡ Быстрый старт

## За 5 минут до запуска

### 1. Установка (1 минута)

```bash
npm run install:all
```

### 2. Настройка Telegram (2 минуты)

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot` и следуйте инструкциям
3. Получите токен бота
4. Отправьте `/start` вашему боту
5. Откройте: `https://api.telegram.org/botВАШ_ТОКЕН/getUpdates`
6. Найдите `"chat":{"id":` - это ваш Chat ID

### 3. Создание .env файла (30 секунд)

Создайте файл `server/.env`:

```env
PORT=5000
TELEGRAM_BOT_TOKEN=ваш_токен_здесь
TELEGRAM_CHAT_ID=ваш_chat_id_здесь
```

### 4. Запуск (30 секунд)

```bash
npm run dev
```

### 5. Играть! (1 минута)

Откройте [http://localhost:3000](http://localhost:3000) и играйте!

---

## Что дальше?

- 📖 Полная документация: [README.md](./README.md)
- 📱 Настройка Telegram: [TELEGRAM_SETUP.md](./TELEGRAM_SETUP.md)
- 🚀 Деплой: [DEPLOY.md](./DEPLOY.md)

