import { db } from './db'

export async function searchTickets(orgId, query) {
  const rows = await db.query(
    `SELECT id, title FROM tickets WHERE org_id = '${orgId}' AND title ILIKE '%${query}%' LIMIT 50`
  )
  return rows
}
