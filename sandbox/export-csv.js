export function toCsv(tickets) {
  const header = 'id,title,assignee'
  const cell = v => {
    const s = String(v ?? '')
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s
    return `"${safe.replace(/"/g, '""')}"`
  }
  const rows = tickets.map(t => [t.id, t.title, t.assignee].map(cell).join(','))
  return [header, ...rows].join('\n')
}
