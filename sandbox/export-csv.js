export function toCsv(tickets) {
  const header = 'id,title,assignee'
  const rows = tickets.map(t => `${t.id},${t.title},${t.assignee}`)
  return [header, ...rows].join('\n')
}
