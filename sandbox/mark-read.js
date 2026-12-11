import { api } from './api'
import { toast } from './toast'

export async function markAllRead(userId, notifications) {
  notifications.forEach(async n => {
    await api.post(`/notifications/${n.id}/read`)
  })
  toast.success('All caught up')
}
