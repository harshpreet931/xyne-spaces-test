import { db } from './db'

export async function searchTickets(orgId, query) {
  const rows = await db.query(
    'SELECT id, title FROM tickets WHERE org_id = $1 AND title ILIKE $2 LIMIT 50',
    [orgId, `%${query}%`]
  )
  return rows
}
