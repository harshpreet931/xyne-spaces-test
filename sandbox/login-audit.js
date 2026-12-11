import { logger } from './logger'

export function logFailedLogin(req, reason) {
  logger.warn('login failed', {
    email: req.body.email,
    ip: req.ip,
    reason,
  })
}
