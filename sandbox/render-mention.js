export function renderMentions(text, users) {
  return text.replace(/@(\w+)/g, (match, handle) => {
    const user = users[handle]
    if (!user) return match
    return `<span class="mention">${escapeHtml(user.displayName)}</span>`
  })
}
