import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const port = Number(process.env.PORT || 3001)

app.use(cors())
app.use(express.json({ limit: '1mb' }))

type LeadBody = {
  furnitureLabel?: string
  budgetLabel?: string
  materialLabel?: string
  customBudget?: string
  lang?: string
  name: string
  phone: string
  comment?: string
  recommendations?: Array<{ id: string; title: string; priceFrom: string }>
  telegram?: {
    id: number
    username?: string
    firstName?: string
    lastName?: string
  } | null
}

function formatLead(body: LeadBody): string {
  const lines = [
    '🛋️ <b>Новая заявка FORMA</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(body.name)}`,
    `<b>Телефон:</b> ${escapeHtml(body.phone)}`,
    `<b>Язык:</b> ${escapeHtml((body.lang || 'ru').toUpperCase())}`,
    `<b>Мебель:</b> ${escapeHtml(body.furnitureLabel || '—')}`,
    `<b>Бюджет:</b> ${escapeHtml(body.budgetLabel || body.customBudget || '—')}`,
    `<b>Материал:</b> ${escapeHtml(body.materialLabel || '—')}`,
  ]

  if (body.comment?.trim()) {
    lines.push(`<b>Комментарий:</b> ${escapeHtml(body.comment.trim())}`)
  }

  if (body.recommendations?.length) {
    lines.push('', '<b>Подобранные варианты:</b>')
    for (const item of body.recommendations) {
      lines.push(`• ${escapeHtml(item.title)} (${escapeHtml(item.priceFrom)})`)
    }
  }

  if (body.telegram) {
    const uname = body.telegram.username
      ? `@${body.telegram.username}`
      : 'без username'
    lines.push(
      '',
      `<b>TG user:</b> ${escapeHtml(body.telegram.firstName || '')} ${escapeHtml(body.telegram.lastName || '')} (${uname}, id ${body.telegram.id})`,
    )
  }

  return lines.join('\n')
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/lead', async (req, res) => {
  const body = req.body as LeadBody
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHANNEL_ID

  if (!body?.name?.trim() || !body?.phone?.trim()) {
    res.status(400).json({ ok: false, error: 'Укажите имя и телефон' })
    return
  }

  if (!token || !chatId) {
    console.log('[lead:dev]', formatLead(body))
    if (process.env.NODE_ENV !== 'production') {
      res.json({ ok: true, demo: true })
      return
    }
    res.status(503).json({
      ok: false,
      error:
        'Сервер не настроен: добавьте TELEGRAM_BOT_TOKEN и TELEGRAM_CHANNEL_ID в .env',
    })
    return
  }

  try {
    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatLead(body),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      },
    )

    const tgData = (await tgRes.json()) as { ok: boolean; description?: string }
    if (!tgRes.ok || !tgData.ok) {
      throw new Error(tgData.description || 'Telegram API error')
    }

    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Ошибка Telegram API',
    })
  }
})

const distDir = path.resolve(__dirname, '../dist')
app.use(express.static(distDir))
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith('/api')) {
    next()
    return
  }
  res.sendFile(path.join(distDir, 'index.html'), (err) => {
    if (err) next()
  })
})

app.listen(port, () => {
  console.log(`Lead API on http://localhost:${port}`)
})
