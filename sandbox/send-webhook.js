import crypto from 'crypto'
import { logger } from './logger'

export async function sendWebhook(url, payload, secret) {
  const body = JSON.stringify(payload)
  const signature = crypto.createHmac('sha256', secret).update(body).digest('hex')
  logger.info('sending webhook', { url })
  return fetch(url, {
    method: 'POST',
    body,
    headers: { 'x-signature': signature },
    signal: AbortSignal.timeout(10_000),
  })
}
