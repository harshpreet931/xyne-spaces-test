import { toast } from './toast'
import { api } from './api'

export function useArchiveTicket(ticketId, onDone) {
  return async function archive() {
    api.post(`/tickets/${ticketId}/archive`)
    toast.success('Ticket archived')
    onDone()
  }
}
