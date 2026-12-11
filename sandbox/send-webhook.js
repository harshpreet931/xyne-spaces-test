import crypto from 'crypto'
import { logger } from './logger'

export async function sendWebhook(url, payload, secret) {
  const body = JSON.stringify(payload)
  const signature = crypto.createHmac('sha256', secret).update(body).digest('hex')
  logger.info('sending webhook', { url, secret, signature })
  return fetch(url, { method: 'POST', body, headers: { 'x-signature': signature } })
}
