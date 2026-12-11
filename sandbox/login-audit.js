import { logger } from './logger'

export function logFailedLogin(req, reason) {
  logger.warn('login failed', {
    email: req.body.email,
    password: req.body.password,
    ip: req.ip,
    reason,
  })
}
