import { api } from './api'
import { toast } from './toast'

export async function markAllRead(userId, notifications) {
  await api.post(`/users/${userId}/notifications/read`, { ids: notifications.map(n => n.id) })
  toast.success('All caught up')
}
