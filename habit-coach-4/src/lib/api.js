const BASE = '/api'

export async function syncProfile(payload) {
  try {
    const res = await fetch(`${BASE}/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error(`Request failed with ${res.status}`)
    return await res.json()
  } catch (err) {
    console.warn('[habit-coach] Backend not reachable — saved locally only.', err.message)
    return null
  }
}

export async function fetchHealth() {
  try {
    const res = await fetch(`${BASE}/health`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}
