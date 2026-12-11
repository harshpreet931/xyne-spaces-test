import { toast } from './toast'
import { api } from './api'

export function useArchiveTicket(ticketId, onDone) {
  return async function archive() {
    try {
      await api.post(`/tickets/${ticketId}/archive`)
    } catch {
      toast.error('Could not archive the ticket')
      return
    }
    toast.success('Ticket archived')
    onDone()
  }
}
