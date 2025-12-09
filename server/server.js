import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import axios from 'axios'
import path from 'path'
import { fileURLToPath } from 'url'

// Поддержка .env как в папке server, так и в корне репо
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.join(__dirname, '.env') })
dotenv.config({ path: path.join(__dirname, '..', '.env') })

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Генерация случайного 5-значного промокода
function generatePromoCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // Исключаем похожие символы
  let code = ''
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

// Отправка сообщения в Telegram
async function sendTelegramMessage(message) {
  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.log('Telegram не настроен. Сообщение не отправлено:', message)
    return
  }

  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`
    await axios.post(url, {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: 'HTML'
    })
    console.log('Сообщение отправлено в Telegram:', message)
  } catch (error) {
    const detail = error.response?.data || error.message
    console.error('Ошибка при отправке в Telegram:', detail)
  }
}

// Роут для победы игрока
app.post('/api/game/win', async (req, res) => {
  try {
    const promoCode = generatePromoCode()
    const message = `🎉 Победа! Промокод выдан: <b>${promoCode}</b>`
    
    await sendTelegramMessage(message)
    
    res.json({
      success: true,
      promoCode: promoCode
    })
  } catch (error) {
    console.error('Ошибка при обработке победы:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка сервера'
    })
  }
})

// Роут для проигрыша игрока
app.post('/api/game/lose', async (req, res) => {
  try {
    await sendTelegramMessage('😔 Проигрыш')
    
    res.json({
      success: true
    })
  } catch (error) {
    console.error('Ошибка при обработке проигрыша:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка сервера'
    })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`)
  console.log(`📱 Telegram бот: ${process.env.TELEGRAM_BOT_TOKEN ? 'Настроен' : 'Не настроен'}`)
})

