export async function syncProfile(payload) {
  try {
    const res = await fetch('/api/profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    if (!res.ok) throw new Error(`${res.status}`)
    return await res.json()
  } catch (err) { console.warn('[habit-coach] Backend not reachable.', err.message); return null }
}
