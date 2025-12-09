# 🚀 Инструкция по деплою

## Вариант 1: Vercel (Frontend) + Railway (Backend) - Рекомендуется

### Деплой Backend на Railway

1. Зарегистрируйтесь на [Railway](https://railway.app) (можно через GitHub)
2. Нажмите "New Project" → "Deploy from GitHub repo"
3. Выберите ваш репозиторий
4. В настройках проекта:
   - **Root Directory**: `server`
   - **Start Command**: `npm start`
5. Добавьте переменные окружения в разделе "Variables":
   ```
   PORT=5000
   TELEGRAM_BOT_TOKEN=ваш_токен
   TELEGRAM_CHAT_ID=ваш_chat_id
   ```
6. Railway автоматически даст вам URL (например: `https://your-app.railway.app`)
7. Скопируйте этот URL - он понадобится для frontend

### Деплой Frontend на Vercel

1. Установите Vercel CLI: `npm i -g vercel`
2. Перейдите в папку client: `cd client`
3. Создайте файл `.env.production`:
   ```
   VITE_API_URL=https://your-app.railway.app/api
   ```
4. Запустите: `vercel`
5. Следуйте инструкциям (или используйте веб-интерфейс Vercel)
6. В настройках проекта добавьте переменную окружения:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-app.railway.app/api`
7. Пересоберите проект

**Или через веб-интерфейс Vercel:**
1. Зайдите на [vercel.com](https://vercel.com)
2. Импортируйте репозиторий
3. В настройках:
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Добавьте переменную окружения `VITE_API_URL`

## Вариант 2: Render (Full Stack)

### Backend

1. Зарегистрируйтесь на [Render](https://render.com)
2. Создайте новый "Web Service"
3. Подключите GitHub репозиторий
4. Настройки:
   - **Name**: `tic-tac-toe-backend`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Добавьте переменные окружения
6. Render даст вам URL (например: `https://tic-tac-toe-backend.onrender.com`)

### Frontend

1. Создайте новый "Static Site"
2. Подключите тот же репозиторий
3. Настройки:
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Добавьте переменную окружения:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://tic-tac-toe-backend.onrender.com/api`
5. Пересоберите сайт

## Вариант 3: Netlify (Frontend) + Heroku (Backend)

### Backend на Heroku

1. Установите [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
2. Войдите: `heroku login`
3. Создайте приложение: `heroku create your-app-name`
4. Перейдите в папку server: `cd server`
5. Создайте файл `Procfile`:
   ```
   web: node server.js
   ```
6. Деплой: `git subtree push --prefix server heroku main`
7. Добавьте переменные окружения:
   ```bash
   heroku config:set TELEGRAM_BOT_TOKEN=ваш_токен
   heroku config:set TELEGRAM_CHAT_ID=ваш_chat_id
   ```

### Frontend на Netlify

1. Зарегистрируйтесь на [Netlify](https://netlify.com)
2. Подключите репозиторий
3. Настройки:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
4. Добавьте переменную окружения:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-app-name.herokuapp.com/api`

## Проверка после деплоя

1. Откройте ваш frontend URL
2. Сыграйте в игру
3. Выиграйте и проверьте:
   - Промокод появился на экране ✓
   - Сообщение пришло в Telegram ✓
4. Проиграйте и проверьте:
   - Появилось предложение сыграть ещё раз ✓
   - Сообщение "Проигрыш" пришло в Telegram ✓

## Устранение проблем

### CORS ошибки
- Убедитесь, что в `server/server.js` включен CORS
- Проверьте, что frontend URL добавлен в allowed origins (если нужно)

### API не работает
- Проверьте переменную окружения `VITE_API_URL` в frontend
- Убедитесь, что backend запущен и доступен
- Проверьте логи на платформе деплоя

### Telegram не работает
- Проверьте переменные окружения на backend
- Убедитесь, что бот запущен (`/start` отправлен)
- Проверьте логи сервера

