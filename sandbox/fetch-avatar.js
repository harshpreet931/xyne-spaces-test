export async function fetchAvatarMeta(userId) {
  const res = await fetch(`/api/users/${userId}/avatar`)
  if (!res.ok) return null
  const data = await res.json()
  return { url: data.url, color: data.color }
}
