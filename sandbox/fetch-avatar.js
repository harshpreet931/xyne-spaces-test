export async function fetchAvatarMeta(userId) {
  const res = await fetch(`/api/users/${userId}/avatar`)
  const data = await res.json()
  return { url: data.url, color: data.color }
}
