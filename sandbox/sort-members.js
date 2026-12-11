const ROLE_ORDER = { owner: 0, admin: 1, member: 2 }

export function sortMembers(members) {
  return [...members].sort((a, b) => {
    const byRole = ROLE_ORDER[a.role] - ROLE_ORDER[b.role]
    return byRole || a.name.localeCompare(b.name)
  })
}
